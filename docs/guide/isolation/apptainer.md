# Apptainer / Singularity

Apptainer (formerly Singularity) is the container technology for **HPC clusters**. It runs without root privileges and is supported by most supercomputing centers.

::: info Singularity → Apptainer
Singularity was renamed to Apptainer in 2021. The two are compatible — `.sif` images work with both. Use `apptainer` on new installations.
:::

## Why Apptainer for HPC?

| Feature | Docker | Apptainer |
|---|---|---|
| Requires root to run | ✅ Yes | ❌ No |
| HPC scheduler compatible | Limited | ✅ Yes |
| Converts Docker images | — | ✅ Yes |
| MPI support | Limited | ✅ Native |

## Pull a Docker Image

The easiest way to use Apptainer is to convert an existing Docker image:

```bash
# Pull and convert a Docker image to .sif format
apptainer pull docker://my-unit:1.0

# Run it
apptainer run my-unit_1.0.sif \
  --input /data/input.h5 \
  --output /data/output.h5
```

## Build from a Definition File

```singularity
# unit.def
Bootstrap: docker
From: continuumio/miniconda3:24.1.2-0

%files
    environment.yml /app/environment.yml
    run.py /app/run.py

%post
    conda env create -f /app/environment.yml
    conda clean -afy

%runscript
    conda run -n my-unit-env python /app/run.py "$@"
```

```bash
apptainer build unit.sif unit.def
```

## Bind Mounts (Equivalent to Docker `-v`)

```bash
apptainer run \
  --bind /scratch/data:/data \
  unit.sif \
  --input /data/input.h5 \
  --output /data/output.h5
```

## Using Apptainer in Nextflow

```groovy
process run_on_hpc {
    container 'unit.sif'

    input:
    path input_data

    output:
    path 'results.h5'

    script:
    """
    python run.py --input ${input_data} --output results.h5
    """
}
```

```groovy
// nextflow.config — switch between local Docker and HPC Apptainer
profiles {
    local {
        docker.enabled = true
    }
    hpc {
        apptainer.enabled = true
        apptainer.autoMounts = true
        process.executor = 'slurm'
    }
}
```

Run the same workflow locally or on HPC:

```bash
# Local
nextflow run main.nf -profile local

# HPC
nextflow run main.nf -profile hpc
```

## MPI Workloads

For MPI-parallel processes, Apptainer integrates with the host MPI stack:

```bash
mpirun -n 8 apptainer exec unit.sif python mpi_script.py
```

::: tip Cache your images
On HPC systems, build `.sif` files once and store them in a shared location. Use `NXF_SINGULARITY_CACHEDIR` to point Nextflow to your cache.
:::

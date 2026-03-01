# Docker

Use Docker when you need **OS-level isolation** — system libraries, compiled binaries, GPU drivers, or full reproducibility across platforms.

## The Template

```dockerfile
# Dockerfile
FROM continuumio/miniconda3:24.1.2-0

WORKDIR /app

# Copy and install environment
COPY environment.yml .
RUN conda env create -f environment.yml && conda clean -afy

# Copy source
COPY run.py .

# Activate environment and run
SHELL ["conda", "run", "-n", "my-unit-env", "/bin/bash", "-c"]
ENTRYPOINT ["conda", "run", "--no-capture-output", "-n", "my-unit-env", "python", "run.py"]
```

## Build and Run

```bash
# Build
docker build -t my-unit:1.0 .

# Run with mounted I/O directory
docker run --rm \
  -v $(pwd)/data:/data \
  my-unit:1.0 \
  --input /data/input.h5 \
  --output /data/output.h5
```

::: tip Mount, don't embed data
Always mount data directories with `-v`. Never bake data into the image — it defeats reusability.
:::

## GPU Support

```dockerfile
FROM nvidia/cuda:12.3.0-cudnn8-runtime-ubuntu22.04

# ... rest of Dockerfile
```

```bash
docker run --rm --gpus all \
  -v $(pwd)/data:/data \
  my-gpu-unit:1.0
```

## Using Docker in Nextflow

```groovy
process run_with_docker {
    container 'my-unit:1.0'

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

Enable containers in `nextflow.config`:

```groovy
docker.enabled = true
```

## Best Practices

| Do | Avoid |
|---|---|
| Pin base image tags (`FROM ubuntu:22.04`) | Using `latest` tags |
| Use `.dockerignore` | Copying the whole repo into the image |
| Push to a registry (DockerHub, GHCR) | Sharing images as tarballs |
| Tag images with a version | Overwriting the `latest` tag in production |

## Template Repository

```bash
ls showmehow/templates/isolation/docker/
```

| Template | Description |
|---|---|
| `python-conda` | Conda + Python inside Docker |
| `r-conda` | Conda + R inside Docker |
| `cuda-python` | CUDA + Python for GPU workloads |
| `multi-stage` | Smaller final image via multi-stage build |

## Next: Apptainer for HPC

Running on an HPC cluster without root access? See [Apptainer / Singularity →](/guide/isolation/apptainer)

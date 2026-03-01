# Quickstart

Get a SHOWME.how workflow running in under 10 minutes.

## Prerequisites

You need exactly two tools installed:

```bash
# 1. Conda or Mamba (package manager)
# Install Miniconda: https://docs.conda.io/en/latest/miniconda.html
# Or Mamba (faster): https://mamba.readthedocs.io

# 2. Nextflow (workflow manager)
curl -s https://get.nextflow.io | bash
mv nextflow ~/.local/bin/
```

## Clone the Repository

```bash
git clone https://github.com/nicodirkes/showmehow.git
cd showmehow
```

## Pick a Template

The repository contains ready-to-run templates organized by pillar:

```
showmehow/
├── templates/
│   ├── isolation/
│   │   ├── conda/          # Conda environment templates
│   │   └── docker/         # Dockerfile templates
│   ├── interoperation/
│   │   ├── hdf5/           # HDF5 read/write examples (Python & R)
│   │   └── json/           # JSON schema + validation
│   └── orchestration/
│       ├── nextflow/       # Nextflow workflow patterns
│       └── snakemake/      # Snakemake workflow patterns
└── usecases/               # End-to-end examples
```

## Run a Use Case

```bash
# Run the GP emulator benchmarking use case
cd usecases/gp-emulators
nextflow run workflows/main.nf -params-file params.yaml -profile local
```

Results appear in `results/`. That's it.

## What Just Happened?

Nextflow automatically:
1. **Resolved environments** — each step ran in its isolated Conda env
2. **Scheduled steps** — parallel steps ran concurrently
3. **Passed data** — steps exchanged data via HDF5 files
4. **Produced a report** — check `results/report.html`

## Next Steps

- Understand the approach: [The Three Pillars](/guide/pillars)
- Adapt an isolation template: [Conda](/guide/isolation/conda) · [Docker](/guide/isolation/docker)
- Add interoperation: [Data Formats](/guide/interoperation/formats) · [I/O Interfaces](/guide/interoperation/interfaces)
- Build your own workflow: [Nextflow](/guide/orchestration/nextflow) · [Snakemake](/guide/orchestration/snakemake)

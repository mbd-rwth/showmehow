# Nextflow

Nextflow is the recommended orchestrator for SHOWME.how workflows. Its DSL2 syntax is modular, its container support is native, and it scales from laptop to HPC cluster by changing one config flag.

## Project Structure

```
my-workflow/
├── main.nf              # Entry point — defines the workflow graph
├── nextflow.config      # Configuration (executors, profiles, resources)
├── params.yaml          # User-facing parameters
├── modules/             # Reusable process definitions
│   ├── preprocess.nf
│   ├── evaluate.nf
│   └── benchmark.nf
└── conf/
    ├── profiles.config  # local / hpc / cloud profiles
    └── resources.config # CPU / memory per process
```

## A Complete Example

The pattern used in SHOWME.how use cases:

**`modules/preprocess.nf`**
```groovy
process PREPROCESS {
    conda 'environment.yml'         // isolation
    publishDir 'results/preprocess' // copy outputs here

    input:
    path raw_data

    output:
    path 'processed.h5'             // HDF5 for interoperation

    script:
    """
    python preprocess.py --input ${raw_data} --output processed.h5
    """
}
```

**`modules/evaluate.nf`**
```groovy
process EVALUATE {
    tag "${model_name}"             // label each parallel task
    container "my-unit:1.0"        // Docker container

    input:
    tuple val(model_name), path(processed_data)

    output:
    path "${model_name}_metrics.json"

    script:
    """
    python evaluate.py \
        --model ${model_name} \
        --input ${processed_data} \
        --output ${model_name}_metrics.json
    """
}
```

**`main.nf`**
```groovy
include { PREPROCESS } from './modules/preprocess'
include { EVALUATE   } from './modules/evaluate'
include { BENCHMARK  } from './modules/benchmark'

workflow {
    // Define inputs
    raw_data = Channel.fromPath(params.input)
    models   = Channel.of('ExactGP', 'DKL', 'RGaSP', 'PCA-RGaSP')

    // Execute graph
    processed = PREPROCESS(raw_data)

    // Scatter: run EVALUATE for each model in parallel
    metrics = EVALUATE(models.combine(processed))

    // Gather: collect all metrics and benchmark
    BENCHMARK(metrics.collect())
}
```

## Configuration

**`nextflow.config`**
```groovy
params {
    input  = 'data/raw.h5'
    outDir = 'results'
}

profiles {
    local {
        docker.enabled      = true
        docker.runOptions   = '-u $(id -u):$(id -g)'
    }
    hpc {
        apptainer.enabled   = true
        apptainer.autoMounts = true
        process.executor    = 'slurm'
        process.queue       = 'compute'
    }
    cloud {
        docker.enabled      = true
        process.executor    = 'awsbatch'
        aws.region          = 'eu-central-1'
        workDir             = 's3://my-bucket/nextflow-work'
    }
}
```

## Running the Workflow

```bash
# Local
nextflow run main.nf -params-file params.yaml -profile local

# HPC
nextflow run main.nf -params-file params.yaml -profile hpc

# Resume after failure
nextflow run main.nf -params-file params.yaml -profile hpc -resume

# Generate DAG visualization
nextflow run main.nf -with-dag flowchart.png
```

## Resource Configuration

```groovy
// conf/resources.config
process {
    withLabel: 'cpu_intensive' {
        cpus   = 8
        memory = '32 GB'
        time   = '4 h'
    }
    withLabel: 'gpu' {
        accelerator = 1
        containerOptions = '--gpus all'
    }
}
```

Label processes in modules:

```groovy
process TRAIN_MODEL {
    label 'gpu'
    // ...
}
```

## See It in Action

→ [GP Emulator Benchmarking Use Case](/usecases/gp-emulators) — a complete Nextflow workflow with Python and R units running in parallel.

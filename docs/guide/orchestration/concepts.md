# Key Concepts

Understanding these concepts makes reading Nextflow and Snakemake workflows intuitive.

## Directed Acyclic Graph (DAG)

A workflow is a graph where:
- **Nodes** are computational units (processes / rules)
- **Edges** are data dependencies
- **Acyclic** means no step depends on its own output (no cycles)

The orchestrator uses the DAG to determine what can run in parallel and what must wait.

## Process / Rule

The fundamental unit of a workflow — a single computational step with declared inputs and outputs.

```
Process = Environment + Script + Input declaration + Output declaration
```

## Channel / Queue

In Nextflow, data flows between processes through **channels** — asynchronous queues that hold file paths or values.

```
[input.h5] ──channel──> [process A] ──channel──> [process B]
```

This enables **streaming**: as soon as one item finishes Process A, it enters Process B — even if other items are still running in A.

## Parallelism

Orchestrators parallelize at two levels:

**1. Task-level parallelism** — independent processes run simultaneously:

```
preprocess ──> [model_A, model_B, model_C]  ← these run in parallel
                        │
                    benchmark
```

**2. Data-level parallelism** — one process runs many times with different inputs (scatter):

```
# Run model evaluation for each dataset in parallel
datasets = ['synthetic', 'tsunami', 'cryosphere']
evaluate.each(datasets)   # 3 parallel jobs
```

## Scatter / Gather

A common pattern: **scatter** a computation across many inputs, then **gather** the results:

```
               ┌─ evaluate(dataset_1) ─┐
               │                        │
input_list ────┼─ evaluate(dataset_2) ─┼────> gather ──> benchmark
               │                        │
               └─ evaluate(dataset_3) ─┘
```

In Nextflow, channels handle this naturally. In Snakemake, `expand()` does the scattering.

## Execution Profiles

A profile is a named configuration that changes *where* the workflow runs — not *what* it computes:

| Profile | Executor | Containers |
|---|---|---|
| `local` | Your machine | Docker |
| `hpc` | SLURM / PBS | Apptainer |
| `cloud` | AWS Batch / GCP | Docker |

Switch with a single flag: `nextflow run main.nf -profile hpc`

## Caching and Resumability

Orchestrators cache completed tasks. If a run fails halfway, `-resume` restarts from the last successful step — not from the beginning.

```bash
nextflow run main.nf -resume      # skip already-completed tasks
snakemake --rerun-incomplete      # re-run only incomplete tasks
```

This is essential for long-running scientific workflows.

## Provenance

Every run produces a complete record of:
- Which software versions ran (environment specs)
- Which input data was used (file checksums)
- What outputs were produced
- When and where each step ran

Nextflow stores this in `.nextflow/` and produces an HTML report. Snakemake logs all executed commands.

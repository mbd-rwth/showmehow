# Orchestration Overview

## Why an Orchestrator?

You have isolated units that communicate through neutral formats. Now you need to:

- Run them in the **right order**
- Execute **independent steps in parallel**
- Handle **failures and retries**
- Track **data provenance**
- Scale to **HPC or cloud** without code changes

Doing this manually with shell scripts is fragile. A **workflow manager** handles all of this declaratively — you describe the graph, it handles the rest.

## The Workflow as a DAG

Every SHOWME.how workflow is a **Directed Acyclic Graph (DAG)**:

```
          ┌──────────┐
          │ Data     │
          │ Setup    │
          └────┬─────┘
               │
          ┌────▼─────┐
          │ Preproc  │
          └────┬─────┘
               │
    ┌──────────┴──────────┐
    │                     │
┌───▼─────┐         ┌────▼─────┐
│ Model A │         │ Model B  │
│(Python) │         │   (R)    │
└───┬─────┘         └────┬─────┘
    │                     │
    └──────────┬──────────┘
               │
          ┌────▼─────┐
          │ Benchmark│
          └──────────┘
```

The orchestrator reads this graph, runs parallel branches concurrently, and ensures each step has its inputs before starting.

## Choose Your Tool

| | **Nextflow** | **Snakemake** |
|---|---|---|
| Language | Groovy DSL2 | Python |
| Style | Data-flow / channels | File-based rules |
| Containers | Native (Docker, Apptainer) | ✅ |
| HPC | ✅ Excellent | ✅ Good |
| Cloud | ✅ AWS, GCP, Azure native | ✅ |
| Best for | Large pipelines, bioinformatics-style | File-centric, Python-heavy teams |

::: tip Which one?
If you're new, start with **Nextflow** — its container integration is seamless and it scales to HPC with a single config line. Choose **Snakemake** if your team already knows Python and your workflow is file-centric.
:::

## Key Concepts

- **[Key Concepts →](/guide/orchestration/concepts)** — DAGs, processes, channels, parallelism
- **[Nextflow →](/guide/orchestration/nextflow)** — DSL2 patterns used in SHOWME.how
- **[Snakemake →](/guide/orchestration/snakemake)** — Rule-based equivalent

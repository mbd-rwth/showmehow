# Introduction

## The Problem

Modern engineering studies combine tools from **different programming languages, ecosystems, and teams**. Integrating them typically means:

- Writing fragile language-bridging wrappers
- Reimplementing algorithms in a "common" language (often poorly)
- Fighting dependency conflicts between tools
- Workflows that break when any component is updated

This is the **heterogeneous workflow problem** — and it kills research velocity.

## The SHOWME.how Solution

SHOWME.how provides a principled, three-pillar blueprint for building computational workflows that are:

| Property | What it means |
|---|---|
| **Reproducible** | Anyone can re-run any step, anywhere |
| **Reusable** | Components snap into new workflows without modification |
| **Interoperable** | Python, R, Julia, MATLAB — mix freely |
| **Scalable** | From laptop to HPC cluster without code changes |

## The Three Pillars

```
┌─────────────────────────────────────────────────────┐
│                   ORCHESTRATION                      │
│         (Nextflow · Snakemake · Workflow DAG)        │
├──────────────────────┬──────────────────────────────┤
│     ISOLATION        │       INTEROPERATION          │
│  (Conda · Docker ·   │   (HDF5 · JSON · Zarr ·      │
│   Apptainer)         │    HTTP · S3)                 │
└──────────────────────┴──────────────────────────────┘
```

Each pillar solves a distinct problem and they compose cleanly:

- **[Isolation](/guide/isolation/overview)** — each tool lives in its own environment
- **[Interoperation](/guide/interoperation/overview)** — tools exchange data through neutral formats
- **[Orchestration](/guide/orchestration/overview)** — a workflow manager wires everything together

## Who Is This For?

- **Researchers** building computational pipelines that span multiple tools or languages
- **Engineers** integrating state-of-the-art research code into application workflows
- **Teams** wanting to reuse existing software without rewriting it

## Open Source Repository

All templates, patterns, and end-to-end examples live in the [SHOWME.how GitHub repository](https://github.com/nicodirkes/showmehow).

::: tip Ready to dive in?
Start with [The Three Pillars](/guide/pillars) for the conceptual overview, or jump to [Quickstart](/guide/quickstart) to see a working example in minutes.
:::

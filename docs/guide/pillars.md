# The Three Pillars

SHOWME.how is built on three composable principles. Together they enable heterogeneous workflows that are reproducible, reusable, and scalable.

---

## 📦 Pillar 1: Isolation

> *"Run every tool in its native environment."*

**The challenge:** Different tools have conflicting dependencies. Installing them in a shared environment leads to version conflicts, brittle setups, and "works on my machine" problems.

**The solution:** Isolate each computational unit using either:
- A **package manager** (Conda/Mamba) for Python, R, and multi-language environments
- A **container** (Docker, Apptainer) for full OS-level isolation

Each unit is self-contained. It runs the same way on a laptop, a server, or an HPC cluster.

**Key benefit:** Reuse existing research software as-is — no rewrites, no wrappers.

→ [Isolation Templates](/guide/isolation/overview)

---

## 🔗 Pillar 2: Interoperation

> *"Tools talk through neutral formats, not language bridges."*

**The challenge:** A Python step produces data that an R step needs. How do they exchange it without one calling the other?

**The solution:** Use **language-agnostic data formats** and **platform-agnostic transfer protocols**:

| Category | Examples | Use |
|---|---|---|
| Data interchange | JSON, HDF5, Zarr, NetCDF | Store and pass structured data |
| Data exchange | HTTP, S3, POSIX filesystem | Transfer data between steps |

Each computational unit reads its inputs and writes its outputs in a **defined schema**. The language used to produce or consume that data is irrelevant.

**Key benefit:** Mix Python, R, Julia, MATLAB — freely and cleanly.

→ [Interoperation Patterns](/guide/interoperation/overview)

---

## 🎼 Pillar 3: Orchestration

> *"A workflow manager owns the graph — not your scripts."*

**The challenge:** Running steps in the right order, in parallel where possible, while handling failures, retries, and data provenance.

**The solution:** Express the workflow as a **directed acyclic graph (DAG)** using a modern workflow manager:

- **[Nextflow](/guide/orchestration/nextflow)** — DSL2, channels, containers native, excellent HPC/cloud support
- **[Snakemake](/guide/orchestration/snakemake)** — Python-based rules, great for file-centric workflows

The workflow manager handles scheduling, parallelism, and reproducibility. Your scripts stay simple.

**Key benefit:** Scale from laptop to HPC cluster by changing a config flag — not your code.

→ [Orchestration Examples](/guide/orchestration/overview)

---

## How They Compose

```
Input Data
    │
    ▼
┌─────────────────┐        ┌─────────────────┐
│  Unit A         │        │  Unit B         │
│  (Python/Conda) │──HDF5──│  (R/Docker)     │
└─────────────────┘        └─────────────────┘
         │                          │
         └────────────┬─────────────┘
                      ▼
             Orchestration Layer
             (Nextflow / Snakemake)
                      │
                      ▼
               Output / Results
```

Each unit is isolated in its own environment. Data flows through neutral formats. The orchestrator owns the execution graph.

::: info The result
You get the **combined value** of best-in-class tools from different ecosystems — without the integration tax.
:::

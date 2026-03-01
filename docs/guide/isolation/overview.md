# Isolation Overview

## Why Isolate?

Engineering workflows combine tools with **conflicting requirements** — different Python versions, different system libraries, incompatible R packages. Without isolation:

- Installing one tool breaks another
- Results change when the environment changes
- "Works on my machine" is not reproducible science

**Isolation fixes this** by giving each computational unit its own, fully reproducible environment.

## The Isolation Spectrum

Choose the right level of isolation for each tool:

| Technology | Scope | Best for |
|---|---|---|
| **Conda / Mamba** | Python/R/packages | Data science, ML, scientific Python/R tools |
| **Docker** | Full OS + software | Services, complex dependencies, cloud deployment |
| **Apptainer** | Full OS + software | HPC clusters (runs without root) |

::: tip Rule of thumb
Start with **Conda** — it's the lightest and most portable option. Reach for containers when you need root-level dependencies or full OS control.
:::

## Core Principle: One Tool, One Environment

Each computational unit gets its own isolated environment, defined in a **single versioned file**:

```
unit-a/
├── environment.yml     # Conda: exact package versions
├── run.py              # The actual computation
└── README.md

unit-b/
├── Dockerfile          # Docker: full environment spec
├── run.R               # An R script
└── README.md
```

The environment spec is committed to version control alongside the code. Anyone can reproduce the exact environment from this file.

## Isolation Templates

Browse the ready-to-use templates:

- **[Conda / Mamba →](/guide/isolation/conda)** — Cross-platform package manager templates for Python and R
- **[Docker →](/guide/isolation/docker)** — Container templates for complex dependencies
- **[Apptainer / Singularity →](/guide/isolation/apptainer)** — HPC-compatible container templates

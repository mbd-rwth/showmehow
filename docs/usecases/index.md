# Use Cases

SHOWME.how has been applied to real engineering and scientific workflows. Each use case is a complete, runnable example in the open-source repository.

## What Each Use Case Shows

Every use case demonstrates all three pillars end-to-end:

| Pillar | What you'll find |
|---|---|
| **Isolation** | Environment specs (Conda/Docker) per computational unit |
| **Interoperation** | Data exchange via HDF5/JSON between language-heterogeneous units |
| **Orchestration** | A complete Nextflow or Snakemake workflow DAG |

---

## Featured Use Cases

### 🧊 Sensitivity Analysis of Phase-Change Models
*Cryospheric Exploration*

High-throughput sensitivity analysis of phase-change models relevant to cryosphere simulations. Involves uncertainty quantification over large parameter spaces.

→ [View Use Case](/usecases/usecase6)

---

### 📈 GP Emulator Benchmarking
*High-Dimensional Dataset Evaluation*

A Nextflow pipeline that benchmarks Gaussian Process emulators across implementations in Python (GPyTorch) and R (RobustGaSP) — run in parallel, exchanging data via HDF5.

→ [View Use Case](/usecases/gp-emulators)

---

## Contributing a Use Case

Have you applied SHOWME.how to your own workflow? Contributions are welcome.

A use case should include:
- A `README.md` describing the scientific context
- Environment specs (`environment.yml` or `Dockerfile`) for each unit
- A workflow definition (`main.nf` or `Snakefile`)
- Sample data or a script to generate it
- Expected outputs

→ [Open a PR on GitHub](https://github.com/nicodirkes/showmehow)

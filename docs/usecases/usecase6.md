# Sensitivity Analysis of Phase-Change Models

**Domain:** Cryospheric Exploration
**Workflow type:** High-throughput uncertainty quantification
**Repository:** [nicodirkes/showmehow / usecase6](https://github.com/nicodirkes/showmehow/tree/main/usecase6)

---

## Scientific Context

Phase-change models govern how materials transition between solid and liquid states — critical in cryospheric exploration, where ice-water interactions determine the behavior of polar environments. Understanding model sensitivity tells researchers which parameters matter most and where uncertainty is largest.

This use case performs **large-scale sensitivity analysis** over the parameter space of a phase-change model, requiring many independent model evaluations — a classic high-throughput task.

---

## SHOWME.how Application

### Isolation

Each computational unit runs in its own Conda environment:

- **Simulation unit** — runs the phase-change model in its native language and dependencies
- **Analysis unit** — performs sensitivity index computation (e.g., Sobol indices)
- **Visualization unit** — generates plots and reports

No shared environment. No dependency conflicts between the simulation code and the analysis toolchain.

### Interoperation

- Model outputs are written to **HDF5** — arrays of state variables across parameter samples
- Sensitivity analysis reads the HDF5 outputs, regardless of what language produced them
- A **JSON config** defines the parameter ranges and sampling strategy

### Orchestration

The workflow scatters model evaluations across the parameter space and gathers results for analysis:

```
param_samples.csv
      │
      ▼
┌─────────────────────────────────┐
│ SIMULATE (×N, parallel)         │   ← N independent model runs
│ Conda: simulation-env           │
└──────────────────┬──────────────┘
                   │ HDF5
                   ▼
          ┌─────────────────┐
          │ SENSITIVITY     │         ← Sobol index computation
          │ ANALYSIS        │
          └────────┬────────┘
                   │ JSON
                   ▼
          ┌─────────────────┐
          │ REPORT          │         ← Plots + summary
          └─────────────────┘
```

---

## Key Takeaway

This use case demonstrates that **existing simulation code can be reused as-is**. No wrappers were written to connect the simulation to the analysis tools — they communicate through HDF5 files.

→ [Browse the code on GitHub](https://github.com/nicodirkes/showmehow/tree/main/usecase6)

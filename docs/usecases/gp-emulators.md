# GP Emulator Benchmarking

**Domain:** Scientific Machine Learning / Surrogate Modeling
**Workflow type:** Multi-language benchmarking pipeline
**Repository:** [gary8564/nextflow_demo](https://github.com/gary8564/nextflow_demo)

---

## Scientific Context

Gaussian Process (GP) emulators are powerful surrogate models — but they suffer from the "curse of dimensionality" as input/output dimensions grow. This use case benchmarks four state-of-the-art GP implementations on high-dimensional datasets to identify the best approach for different problem sizes.

**The challenge:** The best GP implementations are spread across **Python** (GPyTorch) and **R** (RobustGaSP). Running a fair comparison requires both — without one reimplementing the other.

---

## SHOWME.how Application

### Isolation

Each model runs in its own Conda environment:

| Unit | Language | Library | Environment |
|---|---|---|---|
| ExactGP | Python | GPyTorch | `environment_cpu.yml` |
| DKL | Python | GPyTorch + deep kernel | `environment_cpu.yml` |
| RGaSP | R | RobustGaSP | per-process conda env |
| PCA-RGaSP | R + Python | RobustGaSP + PCA | per-process conda env |

GPU acceleration is available for Python units via `environment_cuda.yml`.

### Interoperation

Data flows through **HDF5** (hierarchical, language-agnostic):

```
Preprocessing (Python)
  └─ writes: processed.h5
       ├─ /X_train  [float64 array]
       ├─ /y_train  [float64 array]
       ├─ /X_test   [float64 array]
       └─ /y_test   [float64 array]

All 4 model units read processed.h5 independently.
Each writes: {model}_metrics.json
  └─ { "rmse": 0.034, "training_time_s": 12.4 }
```

### Orchestration

The Nextflow DAG parallelizes model evaluation:

```
Data Setup ──> Preprocessing ──┬──> ExactGP  ──┐
                                ├──> DKL      ──┤
                                ├──> RGaSP    ──┼──> Benchmark
                                └──> PCA-RGaSP─┘
```

All four model evaluations run **simultaneously** — limited only by available CPUs.

---

## Datasets

| Dataset | Dimensions | Size |
|---|---|---|
| Synthetic (100D function) | 100 input dims | Small — runs on any laptop |
| Tsunami (Tokushima) | 21,600 input dims | Large — GPU recommended |

The Tsunami dataset is fetched automatically from [Zenodo](https://zenodo.org/records/15093228) during the workflow.

---

## Running It

```bash
git clone --recurse-submodules https://github.com/gary8564/nextflow_demo.git
cd nextflow_demo

# Synthetic dataset (fast)
nextflow run workflows/main.nf -params-file params.yaml -profile local

# Tsunami dataset with GPU
nextflow run workflows/main.nf \
  --caseStudy tsunami_tokushima \
  --outDir results \
  --useGPU true \
  -profile local

# HPC with SLURM
nextflow run workflows/main.nf \
  --caseStudy synthetic_100d_function \
  -profile slurm
```

---

## Results

### Synthetic Case

RMSE vs. training time across all four models — produced automatically by the benchmark step.

### Tsunami Case

At 21,600 input dimensions, RGaSP faces numerical instability (ill-conditioned covariance matrix). Only PCA-RGaSP, ExactGP, and DKL are evaluated — the workflow handles this via conditional logic in the DAG.

---

## Key Takeaway

This use case proves the core SHOWME.how thesis: **you can run Python and R models side-by-side in a fair comparison without writing a single language bridge.** HDF5 is the handshake. Nextflow is the coordinator.

→ [Browse the code on GitHub](https://github.com/gary8564/nextflow_demo)

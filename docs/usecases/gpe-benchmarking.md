---
title: "Benchmarking Gaussian Process Emulators for High-Dimensional Problems"
repo:
  - https://github.com/gary8564/gpe_bench_nxf
  - https://github.com/gary8564/gpe_bench_smk
patterns: [B]
recommendations: [Iso1, Iso4, Int1, Int2, Orch1, Orch2, Orch3]
---

# Benchmarking Gaussian Process Emulators for High-Dimensional Problems

This study benchmarks Gaussian process emulator (GPE) implementations against five datasets, focused on high-dimensional inputs and outputs. It was built by a master's student on macOS, working in Python, who needed to apply a GPE method from outside the geohazard domain and benchmark it against existing implementations reproducibly.

A shared preprocessing unit prepares five datasets, spanning synthetic and real-world scenarios generated locally or fetched from Figshare and Zenodo. The study fans these datasets out to twelve emulator implementations running in parallel, built on GPyTorch in Python and RobustGaSP in R, and covering exact inference, deep kernel learning, dimensionality reduction, and multi-output methods. Each emulator unit reads the preprocessed data, runs independently, and writes results; a metrics aggregation unit gathers all outputs and scores them for comparison.

## Patterns

The preprocessed datasets fan out across twelve independent emulator implementations, then fan back in to a single aggregation unit: [Pattern B](/guide/patterns#pattern-b-fan-out-fan-in-pipeline). See [Pattern composition](/guide/patterns#pattern-composition) for how it combines with the others.

## Recommendations applied

<div class="badge-row">

[Iso1](/guide/isolation/iso1-package-management) [Iso4](/guide/isolation/iso4-automation) [Int1](/guide/interoperation/int1-data-formats) [Int2](/guide/interoperation/int2-location) [Orch1](/guide/orchestration/orch1-automation) [Orch2](/guide/orchestration/orch2-scheduling) [Orch3](/guide/orchestration/orch3-incremental-execution)

</div>

Each emulator unit runs in its own conda environment with a pinned lock file (Iso1), so adding a new emulator introduces no dependency conflict with any existing one. CI regenerates conda lock files automatically whenever an environment specification changes, and CI runs a CPU-only benchmark on a toy case for every push and pull request, uploading the results as a GitHub artifact (Iso4).

Data at every unit boundary is HDF5, exchanged through the filesystem, so any emulator reads and writes through the same format regardless of language (Int1, Int2). Unlike the two calibration studies above, no unit here exchanges data over a live client-server connection, so this study doesn't need Int3.

The study is automated in both Nextflow and Snakemake (Orch1); both support local and SLURM execution profiles (Orch2), and the Snakemake version skips completed emulator runs on rerun (Orch3). Neither version runs a long-lived service process, so this study doesn't need Orch4 either, unlike the two calibration studies.

The master's student added kPCA-PPGaSP, a GPE method from the literature, as a new unit and compared it against the existing implementations; adding it required no changes to any existing unit. Implementing the study in both Nextflow and Snakemake shows that the approach isn't tied to one workflow manager: both versions follow the same unit contracts and produce consistent results. GPU-accelerated execution is available for the PyTorch-based emulators in the SLURM profile. The study has run on macOS and on a local Linux cluster.

## Repository

The study is available in two versions: [Nextflow](https://github.com/gary8564/gpe_bench_nxf) and [Snakemake](https://github.com/gary8564/gpe_bench_smk).

---
layout: home

hero:
  name: "SHOWME.how"
  text: "Reproducible Computational Workflows"
  tagline: A blueprint for heterogeneous model-based engineering workflows built on three pillars — Isolation, Interoperation, and Orchestration.
  image:
    src: /logo.png
    alt: SHOWME.how
  actions:
    - theme: brand
      text: Learn More
      link: /guide/introduction
    - theme: alt
      text: Browse Use Cases
      link: /usecases/
    - theme: alt
      text: Get Started
      link: https://github.com/nicodirkes/showmehow

features:
  - icon: 📦
    title: Isolation
    details: Encapsulate every computational unit in its native environment using Conda, Mamba, Docker, or Apptainer — no wrappers, no rewrites.
    link: /guide/isolation/overview
    linkText: Isolation templates 

  - icon: 🔗
    title: Interoperation
    details: Connect tools written in any language via language-agnostic data formats (JSON, HDF5, Zarr) and platform-agnostic protocols (HTTP, S3).
    link: /guide/interoperation/overview
    linkText: Interoperation patterns 

  - icon: 🎼
    title: Orchestration
    details: Wire isolated units into robust, graph-based pipelines with Nextflow or Snakemake — scalable from laptop to HPC cluster.
    link: /guide/orchestration/overview
    linkText: Orchestration examples 

  - icon: ♻️
    title: Reuse Research Software
    details: Run existing tools in their native environment. No language bridges. No suboptimal reimplementations. Full synergy.
    link: /guide/pillars
    linkText: Learn the approach 

  - icon: 🔬
    title: Real-World Use Cases
    details: Applied to sensitivity analysis of cryospheric models and GP emulator benchmarking in blood-flow simulations.
    link: /usecases/
    linkText: Explore use cases 

  - icon: 📖
    title: Open Source & Growing
    details: An open-source repository with end-to-end examples, isolation templates, and workflow patterns — continuously expanding.
    link: https://github.com/nicodirkes/showmehow
    linkText: Star on GitHub 
---

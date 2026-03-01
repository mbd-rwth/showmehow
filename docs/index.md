---
layout: home
layoutClass: custom-home

hero:
  name: "Reusable"
  text: "Computational Workflows"
  tagline: ..isolate, interoperate, and orchestrate computational units and data for interdisciplinary research at scale.. 
  image:
    src: /showmehow_logo.svg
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

---

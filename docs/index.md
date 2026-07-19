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
      text: GitHub
      link: https://github.com/thealanjason/showmehow

features:
  - title: Isolation
    details: Encapsulate every computational unit in its native environment using conda, Docker, or Apptainer. No wrappers, no rewrites.
    link: /guide/isolation/overview
    linkText: How to isolate

  - title: Interoperation
    details: Connect units written in any language through language-agnostic data formats (CSV, HDF5, Zarr) and standard protocols (HTTP, S3).
    link: /guide/interoperation/overview
    linkText: How to interoperate

  - title: Orchestration
    details: Hand scheduling, data movement, and resumption to a workflow management system such as Nextflow or Snakemake, from laptop to HPC cluster.
    link: /guide/orchestration/overview
    linkText: How to orchestrate

---

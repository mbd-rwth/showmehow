---
title: Introduction
---

# Introduction

The diversity of collaborators and their preferred tools in a computational research ecosystem makes computational studies heterogeneous. SHOWME.how is an approach for building studies that stay reproducible and extensible despite that heterogeneity. It rests on three pillars.

![Overview of the SHOWME.how approach: Isolation, Interoperation, and Orchestration with representative technologies](/figures/showmehow_concept.svg)

- **Isolation** lets any computational unit join the study regardless of its language, operating system, or dependencies, because each unit gets its own environment through package management and containerisation.
- **Interoperation** lets data flow between units regardless of the language they use or where they run, through language-agnostic formats and standard protocols.
- **Orchestration** keeps the study running reliably end-to-end, even as units, collaborators, and infrastructure change, by handing scheduling, data movement, and checkpointing to a workflow management system.

The pillars are independent: each can be adopted on its own, and the others added as your study grows. Got a heterogeneous computational study? Let's make it reliable together.

## Strategies

Each pillar contains strategies that tackle specific problems arising in heterogeneous computational studies. Pick the ones your study needs and follow the link to apply them.

### Isolation

- [Iso1 >>> Package Management](/guide/isolation/iso1-package-management): specify each unit's dependencies using a language-agnostic, cross-platform package manager, with locks for each platform.
- [Iso2 >>> Containerisation](/guide/isolation/iso2-containerisation): when a package manager is not enough, package the unit and its entire OS layer into a container image, one image per unit.
- [Iso3 >>> HPC](/guide/isolation/iso3-hpc): maintain a single Dockerfile as the build definition and convert its Docker image to an Apptainer image for units to also run on compute clusters.
- [Iso4 >>> Build Automation](/guide/isolation/iso4-automation): employ Continuous Integration (CI) to regenerate lock files and rebuild container images, instead of doing that combinatorial work by hand.

### Interoperation

- [Int1 >>> Data Formats](/guide/interoperation/int1-data-formats): use language-agnostic formats at unit boundaries, chosen by the shape (tabular, hierarchical, or arrays) and numerical density of the data.
- [Int2 >>> Location](/guide/interoperation/int2-location): exchange data through a shared filesystem for as long as the study allows, then switch to network protocols.
- [Int3 >>> Bandwidth](/guide/interoperation/int3-bandwidth): when data bandwidth is the study's bottleneck, read bulk data in chunks and connect live units through a client-server setup.

### Orchestration

- [Orch1 >>> Automation](/guide/orchestration/orch1-automation): when a script no longer suffices, hand the study to a workflow management system and declare each unit's inputs, outputs, script, and environment.
- [Orch2 >>> Scheduling](/guide/orchestration/orch2-scheduling): let the workflow management system decide where and when each unit executes, starting it once its inputs are ready.
- [Orch3 >>> Incremental Execution](/guide/orchestration/orch3-incremental-execution): rely on checkpointing, so a failed run restarts from the last completed unit instead of from scratch.
- [Orch4 >>> Service Processes](/guide/orchestration/orch4-service-processes): serve a unit that other units query repeatedly as a long-lived service.

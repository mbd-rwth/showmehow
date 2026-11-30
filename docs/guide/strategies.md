---
title: Pillars and Strategies
---

# Pillars and Strategies

Each pillar of the SHOWME.how approach contains strategies that tackle specific problems arising in heterogeneous computational studies. Follow the links to the strategies your computational study needs. Not sure which ones? Use the [Strategy Finder](/guide/strategy-finder).

## Isolation

- [Iso1 >>> Package Management](/guide/isolation/iso1-package-management): specify each computational unit's dependencies using a language-agnostic, cross-platform package manager, with one lock file for each platform.
- [Iso2 >>> Containerisation](/guide/isolation/iso2-containerisation): when a package manager is not enough, package the computational unit and its entire OS layer into a container image, one image per computational unit.
- [Iso3 >>> HPC](/guide/isolation/iso3-hpc): keep a single build definition and convert its container image for the runtime that HPC clusters allow, so computational units also run there.
- [Iso4 >>> Build Automation](/guide/isolation/iso4-automation): use continuous integration to regenerate lock files and rebuild container images, instead of doing that combinatorial work by hand.

## Interoperation

- [Int1 >>> Data Formats](/guide/interoperation/int1-data-formats): use language-agnostic formats at computational unit boundaries, chosen by the shape (tabular, hierarchical, or arrays) and numerical density of the data.
- [Int2 >>> Location](/guide/interoperation/int2-location): exchange data through a shared filesystem for as long as the computational study allows, then switch to network protocols.
- [Int3 >>> Bandwidth](/guide/interoperation/int3-bandwidth): when data bandwidth is the computational study's bottleneck, read bulk data in chunks and connect live computational units through a client-server setup.

## Orchestration

- [Orch1 >>> Automation](/guide/orchestration/orch1-automation): when a script no longer suffices, hand the computational study to a workflow management system and declare each computational unit's inputs, outputs, script, and environment.
- [Orch2 >>> Scheduling](/guide/orchestration/orch2-scheduling): let the workflow management system decide where and when each computational unit executes, starting it once its inputs are ready.
- [Orch3 >>> Incremental Execution](/guide/orchestration/orch3-incremental-execution): rely on checkpointing, so a failed run restarts from the last completed computational unit instead of from scratch.
- [Orch4 >>> Service Processes](/guide/orchestration/orch4-service-processes): serve a computational unit that other computational units query repeatedly as a long-lived service.

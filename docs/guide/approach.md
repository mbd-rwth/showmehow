---
title: SHOWME.how Approach
---

# SHOWME.how Approach

The diversity of collaborators and their preferred tools in a computational research ecosystem makes computational studies heterogeneous. SHOWME.how is an approach for building computational studies that stay reproducible and extensible despite that heterogeneity. It rests on three pillars.

![Overview of the SHOWME.how approach: Isolation, Interoperation, and Orchestration with representative technologies](/figures/showmehow_concept.svg)

- **Isolation** lets any computational unit join the study regardless of its language, operating system, or dependencies, because each unit gets its own environment through package management and containerisation.
- **Interoperation** lets data flow between units regardless of the language they use or where they run, through language-agnostic formats and standard protocols.
- **Orchestration** keeps the study running reliably end-to-end, even as units, collaborators, and infrastructure change, by handing scheduling, data movement, and checkpointing to a workflow management system.

The pillars and their strategies can be adopted as and when a computational study needs them. Got a heterogeneous computational study? Let's make it reliable together.

<div class="diagnosis-pair">
<div class="diagnosis-button">

[Decompose your computational study](/guide/patterns)

First identify its patterns, computational units, data, and unit boundaries.

</div>
<div class="diagnosis-button alt">

[Diagnose your computational study](/guide/study-diagnosis)

Then find out which strategies the computational study needs.

</div>
</div>

---
title: SHOWME.how Approach
---

# SHOWME.how Approach

The diversity of collaborators and their preferred tools in a computational research ecosystem makes computational studies heterogeneous. SHOWME.how is an approach for building computational studies that stay reproducible and extensible despite that heterogeneity. It rests on three pillars.

![Overview of the SHOWME.how approach: Isolation, Interoperation, and Orchestration with representative technologies](/figures/showmehow_concept.svg)

- **[Isolation](/guide/strategies#isolation)** lets any computational unit join the computational study regardless of its language, operating system, or dependencies, because each computational unit gets its own environment through package management and containerisation.
- **[Interoperation](/guide/strategies#interoperation)** lets data flow between computational units regardless of the language they use or where they run, through language-agnostic formats and standard protocols.
- **[Orchestration](/guide/strategies#orchestration)** keeps the computational study running reliably end-to-end, even as computational units, collaborators, and infrastructure change, by handing scheduling, data movement, and checkpointing to a workflow management system.

The pillars and their strategies can be adopted as and when a computational study needs them. [See all strategies](/guide/strategies). Got a heterogeneous computational study? Let's make it reliable together.

<div class="diagnosis-pair">
<div class="diagnosis-button">

[Decompose your computational study](/guide/patterns)

First identify its patterns, computational units, data, and computational unit boundaries.

</div>
<div class="diagnosis-button alt">

[Diagnose your computational study](/guide/strategy-finder)

Then find out which strategies the computational study needs.

</div>
</div>

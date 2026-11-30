---
title: Workflow Patterns
---

# Workflow Patterns

Most computational studies, whatever their domain, are built from three recurring structures. Recognising them in your own study is the most useful first step in applying the approach, because the strategies apply to the computational units and data that these structures organise.

## Pattern A: parameter sweep pipeline

One computational unit processes many distinct inputs. A generator produces a large set of input configurations (a parameter sweep, varied initial conditions, sampled designs), each configuration is dispatched independently to the same method, and a collector aggregates the outputs into one dataset.

We meet this pattern when training a surrogate model on simulator runs spread across a parameter space, in Monte Carlo uncertainty propagation, and in Sobol sensitivity analysis, where the collected input-output dataset feeds the computation of sensitivity indices.

![Pattern A: a generator produces many input configurations, one method processes each, and a collector aggregates the outputs](/figures/workflow_pattern_a.svg)

## Pattern B: fan-out/fan-in pipeline

Many distinct computational units process the same input. A generator produces one shared input, several method implementations each consume it, and a collector gathers the outputs for comparison. The implementations solve the same problem but differ in mathematical formulation, programming language, or both.

This is the shape of method benchmarking, of ensemble runs with different random seeds, and of inference diagnostics where one set of results fans out to complementary analyses that are gathered into a report.

![Pattern B: a generator passes one shared input to many methods, and a collector gathers their outputs for comparison](/figures/workflow_pattern_b.svg)

## Pattern C: model-based online loop

A model and an algorithm are coupled at run time as a client-server pair. The algorithm queries the model iteratively until an objective is reached, which means both must be alive at the same time. This is fundamentally different from A and B, where every unit starts, runs once, and exits.

Optimisation, Bayesian parameter calibration, model selection, optimal experimental design, and data assimilation all follow this pattern.

![Pattern C: a model and an algorithm exchange data in a loop until an objective is reached](/figures/workflow_pattern_c.svg)

## Patterns compose

A real study rarely matches exactly one pattern. Patterns nest: the method inside a sweep (Pattern A) or a benchmark (Pattern B) may itself be a model-algorithm loop (Pattern C). A calibration study that sweeps over several experimental datasets is a Pattern A whose method is a Pattern C. A unit may also hide tightly coupled internals, such as an MPI-parallel solver, without changing the pattern around it.

So instead of asking "which pattern is my study?", we decompose it level by level: identify the outermost structure, then look inside each unit for further structure.

## From patterns to strategies

Decompose your computational study before you choose strategies. Find the workflow patterns it contains, then list each computational unit, the data it consumes and produces, and the interfaces where units interact. The strategies apply to exactly these things: Isolation to each unit's environment, Interoperation to the data crossing its interfaces, and Orchestration to how the units run together.

<div class="diagnosis-button">

[Diagnose your computational study](/guide/study-diagnosis)

</div>

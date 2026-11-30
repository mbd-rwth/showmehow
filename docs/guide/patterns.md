---
title: Workflow Patterns
---

# Workflow Patterns

Most computational studies, whatever their domain, are built from three recurring structures. Recognising them in your own study is the most useful first step in applying the approach, because the strategies apply to the computational units and data that these structures organise.

## Pattern A: parameter sweep pipeline

One computational unit processes many distinct inputs. A generator produces a large set of input configurations (a parameter sweep, varied initial conditions, sampled designs), each configuration is dispatched independently to the same method, and a collector aggregates the outputs into one dataset.

Examples:

- Surrogate training: run a simulator on many input configurations to train a surrogate model
- Monte Carlo uncertainty propagation: derive output statistics from the ensemble

![Pattern A: a generator produces many input configurations, one method processes each, and a collector aggregates the outputs](/figures/workflow_pattern_a.svg)

## Pattern B: fan-out/fan-in pipeline

Many distinct computational units process the same input. A generator produces one shared input, several method implementations each consume it, and a collector gathers the outputs for comparison. The implementations solve the same problem but differ in mathematical formulation, programming language, or both.

Examples:

- Method benchmarking: evaluate competing implementations on a shared input
- Ensemble runs: vary the random seed to characterise variability or assess convergence
- Inference diagnostics: fan one set of inference results out to complementary analyses

![Pattern B: a generator passes one shared input to many methods, and a collector gathers their outputs for comparison](/figures/workflow_pattern_b.svg)

## Pattern C: model-based online loop

A model and an algorithm are coupled at run time as a client-server pair. The algorithm queries the model iteratively until an objective is reached, so both must be alive at the same time. This differs from Patterns A and B, where each computational unit starts, runs, and exits.

Examples:

Optimisation, Bayesian parameter calibration, model selection, optimal experimental design, and data assimilation.

![Pattern C: a model and an algorithm exchange data in a loop until an objective is reached](/figures/workflow_pattern_c.svg)

## Pattern composition

In practice, computational studies can combine patterns. A computational unit in one pattern can hold another pattern inside it.

For example, when we want to calibrate a model against several experimental datasets, we run one calibration per dataset. That is Pattern A. Each calibration is itself a loop in which an algorithm queries a model until it reaches its objective. That is Pattern C.

## From patterns to strategies

Decompose your computational study before you choose strategies:

1. Find its patterns. Name the outermost pattern, then look inside each computational unit for another one.
2. List each computational unit, the data it consumes and produces, and the boundaries where data passes between computational units.

Such a decomposition allows us to find the right strategies to make our computational study reliable. So, which strategies does your computational study need?

<div class="diagnosis-button alt">

[Diagnose your computational study](/guide/study-diagnosis)

</div>

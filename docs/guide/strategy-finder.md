---
title: Strategy Finder
---

# Strategy Finder

Once the structure of your computational study in its current form has been [decomposed](/guide/patterns), identify whether it is heterogeneous. It is if it has, or soon will have, more than one:

- programming language
- operating system or CPU architecture
- machine, such as a laptop, a high-performance computing (HPC) cluster, or a cloud instance
- collaborator

Every computational study, heterogeneous or not, starts the same way. Give each computational unit its own environment. Pin it with one lock file for each operating system and CPU architecture you use. A lock file fixes every package to an exact version. See [Iso1 >>> Package Management](/guide/isolation/iso1-package-management). Keep your code in a git repository.

The questions below help to identify the strategies your computational study needs. Each one says whether it applies to every computational study or only to heterogeneous ones. Skip a question that does not apply to yours. If your answer is yes, adopt the recommended strategy. If your answer is no, skip it for now.

## Will you run the computational study repeatedly, or does running it by hand slow you down?

Applies to: every computational study.

Also answer yes if your computational units need different environments or infrastructure.

**Recommendation.** Stop running the computational study from a plain script. Declare each computational unit's inputs, outputs, script, and environment. Hand the computational study to a workflow management system. See [Orch1 >>> Automation](/guide/orchestration/orch1-automation).

## Does any computational unit need a container?

Applies to: every computational study.

Answer yes if a computational unit:

- needs a complex build system
- is not available through your package manager
- is legacy software
- runs only on specific operating systems
- must pin system libraries and floating-point behaviour

**Recommendation.** Build one container image for each such computational unit. See [Iso2 >>> Containerisation](/guide/isolation/iso2-containerisation).

## Does an algorithm query a model again and again while both run?

Applies to: every computational study.

Calibration and optimisation are typical examples. The patterns page calls this [Pattern C](/guide/patterns#pattern-c-model-based-online-loop).

**Recommendation.** Run the model as a server and let the algorithm query it as a client. See [Int3 >>> Bandwidth](/guide/interoperation/int3-bandwidth). Keep the server alive while the algorithm runs. See [Orch4 >>> Service Processes](/guide/orchestration/orch4-service-processes). Adopt [Orch1 >>> Automation](/guide/orchestration/orch1-automation) first.

## Would restarting from scratch after a failure be costly?

Applies to: every computational study.

It is costly when single computational units run for a long time, or when the computational study runs a large number of them.

**Recommendation.** Let the workflow management system skip completed computational units on rerun. See [Orch3 >>> Incremental Execution](/guide/orchestration/orch3-incremental-execution). Adopt [Orch1 >>> Automation](/guide/orchestration/orch1-automation) first.

## Do computational units in different languages exchange data?

Applies to: heterogeneous computational studies.

Answer yes if they do, or soon will.

**Recommendation.** Write all data at computational unit boundaries in a language-agnostic format. See [Int1 >>> Data Formats](/guide/interoperation/int1-data-formats).

## Do computational units run on different infrastructure?

Applies to: heterogeneous computational studies.

For example, some run on your laptop and others on an HPC cluster or in the cloud.

**Recommendation.** Let the workflow management system send each computational unit to the right executor. See [Orch2 >>> Scheduling](/guide/orchestration/orch2-scheduling). Adopt [Orch1 >>> Automation](/guide/orchestration/orch1-automation) first.

## Do containerised computational units run on an HPC cluster?

Applies to: heterogeneous computational studies.

HPC clusters typically restrict the container runtime you use on laptops and in the cloud.

**Recommendation.** Use a container runtime fit for HPC, and keep a single build definition. See [Iso3 >>> HPC](/guide/isolation/iso3-hpc).

## Must data move between machines that share no filesystem?

Applies to: heterogeneous computational studies.

For example, a laptop and a cloud instance, or two HPC systems.

**Recommendation.** Move the data through remote storage. See [Int2 >>> Location](/guide/interoperation/int2-location). If large arrays cross the network, use a format specialised for chunked access over a network. See [Int3 >>> Bandwidth](/guide/interoperation/int3-bandwidth).

## Do you rebuild lock files or images by hand for several platforms?

Applies to: heterogeneous computational studies.

This means several operating systems or CPU architectures. Doing it by hand does not scale.

**Recommendation.** Let continuous integration rebuild them on every change. See [Iso4 >>> Build Automation](/guide/isolation/iso4-automation).

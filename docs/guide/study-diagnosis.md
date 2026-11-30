---
title: Study Diagnosis
---

# Study Diagnosis

Answer each question for your own computational study, from the top. Where the answer is yes, follow the links to the strategies that deal with it. Where it is no, move on.

## Is your computational study heterogeneous?

Your computational study is heterogeneous when it involves more than one of the following:

- programming language
- operating system or CPU architecture
- machine or compute location
- collaborator

If it involves only one of each, you need less than this site describes. Create one environment with a lock file for your platform, keep the work in git, and run the steps from a plain script. The remaining strategies can wait until your study grows and its requirements change.

Long or numerous runs change this whatever your answer. If single units are long-running, or the study executes a large number of units, read [Are you running the steps by hand?](#are-you-running-the-steps-by-hand) and [Does a crash or a change mean rerunning everything?](#does-a-crash-or-a-change-mean-rerunning-everything) as well.

## Does it install and run the same on someone else's machine?

Give each unit its own environment, and make that environment reproducible. [Iso1 >>> Package Management](/guide/isolation/iso1-package-management) is the first step: a language-agnostic, cross-platform package manager, with one lock file for each operating system and CPU architecture, so a unit's dependencies can be recreated identically on any matching platform. That is enough for numerically equivalent results across the platforms your collaborators use.

When a lock file is not enough, the next step is [Iso2 >>> Containerisation](/guide/isolation/iso2-containerisation). It applies to units whose dependencies need a complex build system, are not available through the package manager, are legacy software, or exist only on specific operating systems. It also applies when numerical equivalence is not enough and you need a fully controlled environment that pins system libraries and floating-point behaviour as well. A container packages the whole operating system layer. Build one image per unit, so a dependency change in one unit cannot affect another.

Maintaining locks for several platforms, and building images for several CPU architectures, is combinatorial work that does not scale by hand. [Iso4 >>> Build Automation](/guide/isolation/iso4-automation) hands it to continuous integration.

## Can every unit read every other unit's output?

Write all data at unit boundaries in a language-agnostic format, so that adding a unit in a new language never requires changing an existing one. Keep language-specific files such as pickle, NumPy `.npy`, or Julia `.jld2` away from unit boundaries, because a collaborator working in R or C++ would need a Python or Julia runtime just to read them.

[Int1 >>> Data Formats](/guide/interoperation/int1-data-formats) starts with CSV or JSON, which are portable and fine while the data is not numerically heavy. Once the data is mostly floating-point values, move to a binary format that fits its shape: tabular, hierarchical, or multi-dimensional arrays.

## Are you running the steps by hand?

Ask how many units your study has and how complex their dependencies are. A script is enough while few units and collaborators are involved and the study runs once. Hand the study to a workflow management system when it has to run repeatedly, when its units span different environments or infrastructure, or when moving data and activating environments by hand becomes the bottleneck.

[Orch1 >>> Automation](/guide/orchestration/orch1-automation) asks you to declare each unit's inputs, outputs, script, and environment. Workflow managers such as Nextflow and Snakemake read that declaration, and it also lets collaborators understand what a unit expects without reading the code of every other unit.

## Does a crash or a change mean rerunning everything?

Restarting from scratch is costly when single units are long-running or when the study executes a large number of units. [Orch3 >>> Incremental Execution](/guide/orchestration/orch3-incremental-execution) relies on the workflow management system to track which units have completed and to skip them on rerun, so a failure restarts from the last completed unit.

Check how your tool resumes. Snakemake picks up where it stopped when you run the same command again, while Nextflow starts from scratch unless you pass `-resume`.

## Does one unit call another repeatedly while both run?

This is the situation of an algorithm querying a model many times, as in Bayesian parameter calibration, which the workflow patterns page calls [Pattern C](/guide/patterns#pattern-c-model-based-online-loop). Bandwidth becomes the limit when units exchange data at high frequency.

[Int3 >>> Bandwidth](/guide/interoperation/int3-bandwidth) recommends an HTTP-based client-server setup: one unit acts as a server that exposes its computation, and the other queries it repeatedly as a client.

[Orch4 >>> Service Processes](/guide/orchestration/orch4-service-processes) deals with the consequence. The server must stay alive while its client runs, and workflow management systems assume that every unit starts, runs, and exits. Snakemake lets you declare a unit as a service rule. Nextflow has no native support and needs a file-based sentinel. Neither currently restarts a crashed server during a run.

## Does part of the study run on an HPC cluster or in the cloud?

This question applies only when your study uses such infrastructure.

HPC clusters typically restrict Docker for security reasons, which makes Apptainer the container runtime to use there. [Iso3 >>> HPC](/guide/isolation/iso3-hpc) keeps the Dockerfile as the single build definition and converts the Docker image to an Apptainer image as the final step.

[Orch2 >>> Scheduling](/guide/orchestration/orch2-scheduling) has the workflow management system submit each unit to the right executor, whether a local process, a SLURM job, or a cloud backend, once the unit's declared inputs are available. In most cases, moving the study to different infrastructure then changes only the configuration, not the unit code.

## Do your units run on machines with no shared filesystem?

This question applies only when your study spans separate infrastructures.

Exchange data through the filesystem for as long as you can. It works on one laptop and across the nodes of an HPC cluster that share a filesystem. Switch to remote storage only when the study spans infrastructures with no shared filesystem between them, such as a laptop and a cloud instance, or two separate HPC systems.

[Int2 >>> Location](/guide/interoperation/int2-location) recommends S3-compatible object storage in general, and SFTP when the remote side exposes a filesystem. When large arrays cross the network, [Int3 >>> Bandwidth](/guide/interoperation/int3-bandwidth) recommends Zarr over HDF5, because Zarr is designed for chunked access over HTTP and S3.

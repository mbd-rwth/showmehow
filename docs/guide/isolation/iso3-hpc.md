---
id: Iso3
pillar: isolation
title: "Iso3 >>> HPC"
---

# Iso3 >>> HPC

> **Recommendation.** For units that run on HPC clusters, write one `Dockerfile` per unit. Build automation ([Iso4](/guide/isolation/iso4-automation)) publishes each image to a registry. On the cluster, the workflow manager downloads the image and runs it with Apptainer. One version setting in the workflow decides which images are used.

## When this applies

This page applies to every containerised unit that must run on a cluster. If none of your units are containerised, there is nothing to convert: the compute environments built from the conda lock files ([Iso1](/guide/isolation/iso1-package-management)) can be created directly on the cluster.

## Why

Most clusters do not allow Docker as a container runtime, because it needs administrator (root) privileges. [Apptainer](https://apptainer.org/) runs containers as your own user, without a background service. It is the runtime clusters usually offer instead. Ask your cluster's support team if you are unsure, since older clusters may call it Singularity.

We write one `Dockerfile` per unit and use it everywhere: laptop, cloud and cluster. Docker reuses the unchanged steps of a build, so rebuilding after a small edit is quick. One `Dockerfile` also means only one build file to maintain.

We do not convert images by hand. Our build automation publishes each image to a registry, a server that stores images (for example `ghcr.io`). When the workflow runs on a cluster, the workflow manager downloads the image and converts it to Apptainer's file format (`.sif`) itself. Check that your workflow manager does this. If it does not, convert the image by hand as shown below.

Building the same `Dockerfile` twice does not always give the same image, because packages without a fixed version and base image tags such as `julia:1.11` are updated to newer builds over time. So to reproduce a study we do not rebuild. We download the image that build automation published for that release, and we keep each released image in a registry or archive for as long as the study should stay reproducible.

## In practice

Every image carries a tag, a label such as `1.2.0` that says which version it is. One setting in the workflow configuration holds this tag, and every unit uses it, so one change switches all images.

Example (Nextflow), in `nextflow.config` and `main.nf`:

```groovy
// nextflow.config
params.version   = '1.2.0'
params.imageRepo = 'ghcr.io/your-org/your-study'
apptainer.enabled = true     // on the cluster
```
```groovy
// main.nf
process TRAIN_SURROGATE {
    container "${params.imageRepo}/surrogate:${params.version}"
    // ...
}
// development override: nextflow run main.nf --version latest
```

Example (Snakemake), in `config.yaml` and the `Snakefile`:

```yaml
# config.yaml
version: "1.2.0"
image_repo: "docker://ghcr.io/your-org/your-study"
```
```python
# Snakefile
rule train_surrogate:
    container: f"{config['image_repo']}/surrogate:{config['version']}"
    # ...
# run with:  snakemake --software-deployment-method apptainer
# (without this flag the container line is ignored, silently)
# development override: add --config version=latest
```

To make a release:

1. Test a run with the newest build (`latest`).
2. Set `version` to the new number and commit.
3. Tag the commit with the same number and push the tag.
4. Build automation publishes the images under that tag. Configure it so it never overwrites a released tag.

While developing, we override the version with `latest` on the command line (see the examples). To try an image by hand on a cluster, convert it once with `apptainer build unit.sif docker://ghcr.io/your-org/unit:1.2.0`.

Three details are easy to miss. Include `bash` in the image, because workflow managers usually run each step through it and minimal images such as `alpine` leave it out. Depending on your workflow manager, Apptainer may only be needed on the machine that starts the workflow, usually the login node, and the folder where converted images are stored must be readable from all compute nodes. And an image built on an Apple Silicon Mac (`arm64`) will not run on a typical `x86_64` cluster, which is why [Iso2](/guide/isolation/iso2-containerisation) publishes multi-architecture images.

## Related

The image is defined under [Iso2](/guide/isolation/iso2-containerisation) and built by build automation ([Iso4](/guide/isolation/iso4-automation)). Where the manager submits the unit is an orchestration concern ([Orch2](/guide/orchestration/orch2-scheduling)).

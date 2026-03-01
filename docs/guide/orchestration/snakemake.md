# Snakemake

Snakemake is a Python-based workflow manager that uses **file-based rules** — a natural fit if your team knows Python and your workflow is organized around input/output files.

## Project Structure

```
my-workflow/
├── Snakefile            # Entry point — all rules
├── config.yaml          # User-facing parameters
├── rules/               # Modular rule files
│   ├── preprocess.smk
│   ├── evaluate.smk
│   └── benchmark.smk
└── envs/                # Conda environment per rule
    ├── python.yaml
    └── r-stats.yaml
```

## A Complete Example

The same GP emulator workflow translated to Snakemake:

**`config.yaml`**
```yaml
input: data/raw.h5
models:
  - ExactGP
  - DKL
  - RGaSP
  - PCA-RGaSP
outdir: results
```

**`rules/preprocess.smk`**
```python
rule preprocess:
    input:
        raw=config["input"]
    output:
        "{outdir}/processed.h5"
    conda:
        "../envs/python.yaml"       # isolation per rule
    script:
        "../scripts/preprocess.py"
```

**`rules/evaluate.smk`**
```python
rule evaluate:
    input:
        data="{outdir}/processed.h5"
    output:
        "{outdir}/{model}/metrics.json"
    conda:
        lambda w: "../envs/r-stats.yaml" if w.model in ["RGaSP", "PCA-RGaSP"]
                  else "../envs/python.yaml"
    shell:
        """
        python scripts/evaluate.py \
            --model {wildcards.model} \
            --input {input.data} \
            --output {output}
        """
```

**`rules/benchmark.smk`**
```python
rule benchmark:
    input:
        expand("{outdir}/{model}/metrics.json",
               outdir=config["outdir"],
               model=config["models"])     # gather all model outputs
    output:
        "{outdir}/benchmark_report.html"
    conda:
        "../envs/python.yaml"
    script:
        "../scripts/benchmark.py"
```

**`Snakefile`**
```python
configfile: "config.yaml"

include: "rules/preprocess.smk"
include: "rules/evaluate.smk"
include: "rules/benchmark.smk"

rule all:
    input:
        expand("{outdir}/benchmark_report.html", outdir=config["outdir"])
```

## Running the Workflow

```bash
# Dry run — see what will execute
snakemake --dry-run

# Run locally with 4 cores
snakemake --cores 4 --use-conda

# Run on SLURM
snakemake --cores 8 --use-conda \
          --executor slurm \
          --default-resources slurm_account=myaccount \
          --jobs 50

# Resume incomplete run
snakemake --cores 4 --use-conda --rerun-incomplete
```

## Scatter / Gather with `expand()`

`expand()` is Snakemake's way to scatter computation:

```python
# Scatter: one job per model × dataset combination
rule all:
    input:
        expand("results/{dataset}/{model}/metrics.json",
               dataset=["synthetic", "tsunami"],
               model=["ExactGP", "DKL", "RGaSP"])
```

Snakemake resolves the full list of targets and runs them in parallel (up to `--jobs` limit).

## Containers in Snakemake

```python
rule evaluate_gpu:
    input: "data/processed.h5"
    output: "results/dkl/metrics.json"
    container: "docker://my-unit:1.0"
    shell:
        "python evaluate.py --model DKL --input {input} --output {output}"
```

```bash
snakemake --use-singularity --cores 4   # uses Apptainer/Singularity
```

## Nextflow vs. Snakemake at a Glance

| | Nextflow | Snakemake |
|---|---|---|
| Define workflow | Explicit channel graph | Implicit from file targets |
| Parallelism | Channels / scatter | `expand()` |
| Language familiarity | Groovy (new syntax) | Python (familiar) |
| HPC support | ✅ Excellent | ✅ Good |
| Cloud | ✅ Native | ✅ Via plugins |

Both are excellent — choose based on team familiarity and workflow style.

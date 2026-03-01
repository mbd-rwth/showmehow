# Conda / Mamba

Conda is the recommended starting point for most SHOWME.how workflows. It handles Python, R, and many other languages without requiring root access.

::: tip Use Mamba for speed
Mamba is a drop-in replacement for Conda with a much faster dependency solver. Replace `conda` with `mamba` in any command below.
:::

## The Template

Every isolated unit that uses Conda gets an `environment.yml`:

```yaml
# environment.yml
name: my-unit-env
channels:
  - conda-forge
  - defaults
dependencies:
  - python=3.11
  - numpy=1.26
  - scipy=1.12
  - h5py=3.10         # for HDF5 interoperation
  - pip:
    - my-package==1.0
```

::: warning Pin your versions
Always specify exact versions. `numpy` (unpinned) is not reproducible. `numpy=1.26` is.
:::

## Create and Activate

```bash
# Create the environment
conda env create -f environment.yml

# Activate
conda activate my-unit-env

# Run your script
python run.py
```

## Multi-language: Python + R in One Environment

Conda can manage both Python and R in the same environment:

```yaml
name: mixed-env
channels:
  - conda-forge
dependencies:
  - python=3.11
  - r-base=4.3
  - r-robustgasp       # R package
  - numpy
  - h5py
```

## Per-Process Environments in Nextflow

When orchestrating with Nextflow, each process can declare its own Conda environment:

```groovy
process run_analysis {
    conda 'environment.yml'   // or inline: 'python=3.11 numpy scipy'

    input:
    path input_data

    output:
    path 'results.h5'

    script:
    """
    python run.py --input ${input_data} --output results.h5
    """
}
```

Nextflow creates and caches the environment automatically. No manual `conda activate` needed.

## Template Repository

```bash
# Clone the isolation templates
git clone https://github.com/nicodirkes/showmehow.git
ls showmehow/templates/isolation/conda/
```

Available templates:

| Template | Description |
|---|---|
| `python-scientific` | NumPy, SciPy, pandas, h5py |
| `r-statistical` | R 4.x, tidyverse, HDF5 support |
| `python-ml` | PyTorch / TensorFlow + GPU support |
| `mixed-python-r` | Python + R in one environment |

## Exporting a Locked Environment

After development, export the exact resolved environment for maximum reproducibility:

```bash
conda env export --no-builds > environment.lock.yml
```

Commit both `environment.yml` (human-editable) and `environment.lock.yml` (exact lock) to version control.

# Defining I/O Interfaces

An I/O interface is a **contract** between two computational units: what goes in, what comes out, and in what format. Defining this explicitly is what makes units reusable and composable.

## The Interface Contract

Each computational unit should document its interface in a machine-readable schema:

```yaml
# interface.yml — lives alongside the unit's code
name: gp-evaluator
version: 1.0.0
description: Trains and evaluates a Gaussian Process model

inputs:
  - name: X_train
    type: array
    shape: [n_samples, n_features]
    format: hdf5
    path: /X_train
    units: dimensionless

  - name: y_train
    type: array
    shape: [n_samples]
    format: hdf5
    path: /y_train

  - name: config
    type: object
    format: json
    schema:
      model: {type: string, enum: [ExactGP, DKL, RGaSP]}
      seed: {type: integer}

outputs:
  - name: metrics
    type: object
    format: json
    schema:
      rmse: {type: number}
      training_time_s: {type: number}
      model: {type: string}
```

---

## Validate Inputs at Runtime

Always validate inputs at the start of a unit. Fail fast with a clear message.

**Python:**

```python
import h5py, json, sys

def validate_inputs(data_path, config_path):
    # Check required datasets exist
    with h5py.File(data_path, 'r') as f:
        required = ['X_train', 'y_train']
        missing = [k for k in required if k not in f]
        if missing:
            raise ValueError(f"Missing datasets in {data_path}: {missing}")

        X = f['X_train'][:]
        y = f['y_train'][:]

    # Check shapes are compatible
    assert X.shape[0] == y.shape[0], \
        f"Sample count mismatch: X has {X.shape[0]}, y has {y.shape[0]}"

    # Validate config
    with open(config_path) as f:
        config = json.load(f)

    valid_models = ['ExactGP', 'DKL', 'RGaSP']
    assert config['model'] in valid_models, \
        f"Unknown model: {config['model']}. Must be one of {valid_models}"

    return X, y, config
```

**R:**

```r
validate_inputs <- function(data_path, config_path) {
  library(hdf5r)

  f <- H5File$new(data_path, mode='r')
  required <- c('X_train', 'y_train')
  missing <- required[!sapply(required, function(k) f$exists(k))]

  if (length(missing) > 0) {
    stop(paste("Missing datasets:", paste(missing, collapse=', ')))
  }

  X <- f[['X_train']]$read()
  y <- f[['y_train']]$read()
  f$close_all()

  stopifnot(nrow(X) == length(y))
  list(X=X, y=y)
}
```

---

## Standardize CLI Arguments

Give every unit a consistent command-line interface:

```
python run.py --input <data.h5> --config <config.json> --output <results.json>
```

```python
import argparse

parser = argparse.ArgumentParser()
parser.add_argument('--input', required=True, help='Input HDF5 file')
parser.add_argument('--config', required=True, help='Config JSON file')
parser.add_argument('--output', required=True, help='Output JSON file')
args = parser.parse_args()
```

This makes units trivially composable in Nextflow/Snakemake — the orchestrator just passes file paths.

---

## Interface as Documentation

Your `interface.yml` doubles as documentation. Publish it alongside each template in the repository:

```
templates/
└── gp-evaluator/
    ├── interface.yml    ← machine-readable contract
    ├── environment.yml  ← isolation spec
    ├── run.py           ← implementation
    └── README.md        ← human-readable docs
```

::: tip
When a new team member wants to use your unit, they read `interface.yml` first. They don't need to understand the implementation — only the contract.
:::

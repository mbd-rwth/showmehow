# Data Interchange Formats

Language-agnostic formats are the **lingua franca** between isolated units. Any language can read and write them — no serialization glue code required.

## HDF5 — The Workhorse

HDF5 is the default choice for scientific numerical data. It stores arrays natively, supports compression, and is readable in Python, R, Julia, MATLAB, and C/C++.

**Write in Python:**

```python
import h5py
import numpy as np

with h5py.File('output.h5', 'w') as f:
    f.create_dataset('X_train', data=X_train)   # numpy array
    f.create_dataset('y_train', data=y_train)
    f['X_train'].attrs['units'] = 'Pa'           # metadata
    f['X_train'].attrs['description'] = 'Pressure field'
```

**Read in R:**

```r
library(hdf5r)

f <- H5File$new('output.h5', mode='r')
X_train <- f[['X_train']]$read()
y_train <- f[['y_train']]$read()
f$close_all()
```

**When to use HDF5:**
- Multi-dimensional arrays (simulation results, parameter sweeps)
- Large datasets (> 100 MB)
- Data that needs metadata (units, descriptions, provenance)
- Train/test splits passed between steps

---

## JSON — Structured Metadata and Config

JSON is the best choice for structured configurations, small result tables, and metadata. Every language has native JSON support.

**Write in Python:**

```python
import json

result = {
    "model": "ExactGP",
    "rmse": 0.0342,
    "training_time_s": 12.4,
    "hyperparameters": {"lengthscale": 1.2, "noise": 0.01}
}

with open('result.json', 'w') as f:
    json.dump(result, f, indent=2)
```

**Read in R:**

```r
library(jsonlite)
result <- fromJSON('result.json')
cat("RMSE:", result$rmse)
```

**When to use JSON:**
- Configuration files passed to a process
- Scalar results and benchmark metrics
- Structured metadata alongside HDF5 data

---

## Zarr — Chunked, Cloud-Native Arrays

Zarr is an alternative to HDF5 optimized for **cloud storage** and **parallel writes**.

```python
import zarr
import numpy as np

# Write
root = zarr.open('data.zarr', mode='w')
root.create_dataset('pressure', data=pressure_field,
                    chunks=(100, 100), compressor=zarr.Blosc())

# Read (also works directly from S3)
root = zarr.open('s3://my-bucket/data.zarr', mode='r')
```

**When to use Zarr over HDF5:**
- Storing results directly to S3 / cloud object storage
- Very large arrays with parallel write access
- Streaming large datasets

---

## Format Comparison

| Format | Multi-dim Arrays | Metadata | Compression | Cloud | Languages |
|---|---|---|---|---|---|
| **HDF5** | ✅ | ✅ | ✅ | Limited | Python, R, Julia, MATLAB, C |
| **JSON** | ❌ | ✅ | ❌ | ✅ | All |
| **Zarr** | ✅ | ✅ | ✅ | ✅ | Python, Julia, Java |
| **CSV** | ❌ | ❌ | ❌ | ✅ | All |
| **Parquet** | ❌ | ✅ | ✅ | ✅ | Python, R, Java |

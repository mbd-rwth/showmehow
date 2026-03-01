# Data Exchange Protocols

A data format defines the *structure* of data. A protocol defines *how it moves* between units. SHOWME.how uses platform-agnostic protocols so workflows run unchanged on a laptop, an HPC cluster, or in the cloud.

## POSIX Filesystem (Default)

The simplest and most common protocol: Unit A writes a file, Unit B reads it. The orchestrator ensures A finishes before B starts.

```
Unit A ──writes──> output.h5 ──reads──> Unit B
```

**When to use:** Same machine or shared filesystem (NFS, Lustre). Covers most local and HPC workflows.

**In Nextflow:**

```groovy
process unit_a {
    output:
    path 'output.h5'      // declares what it produces

    script: "python unit_a.py"
}

process unit_b {
    input:
    path input_file       // receives unit_a's output

    script: "Rscript unit_b.R --input ${input_file}"
}

workflow {
    unit_b(unit_a())      // Nextflow handles the handoff
}
```

---

## HTTP REST

Use HTTP when units run as **services** or when data exchange crosses network boundaries.

**Expose a result as an HTTP endpoint:**

```python
# server.py (Flask)
from flask import Flask, jsonify
import h5py, numpy as np

app = Flask(__name__)

@app.get('/results')
def get_results():
    with h5py.File('output.h5', 'r') as f:
        data = f['predictions'][:]
    return jsonify({'predictions': data.tolist()})
```

**Fetch in R:**

```r
library(httr)
library(jsonlite)

response <- GET('http://unit-a:5000/results')
data <- fromJSON(content(response, 'text'))
predictions <- data$predictions
```

**When to use HTTP:**
- Microservice-style architectures
- Real-time data exchange between long-running processes
- REST APIs exposed by third-party tools

---

## S3-Compatible Object Storage

S3 is the cloud-native protocol for **large-scale data exchange** — works with AWS S3, MinIO (self-hosted), and most HPC storage systems.

**Write to S3 from Python:**

```python
import boto3
import h5py, io

s3 = boto3.client('s3')

# Write HDF5 directly to S3
buffer = io.BytesIO()
with h5py.File(buffer, 'w') as f:
    f.create_dataset('results', data=results_array)

s3.put_object(Bucket='my-bucket', Key='run-001/results.h5',
              Body=buffer.getvalue())
```

**Read from S3 in R:**

```r
library(aws.s3)

# Download and load
tmp <- tempfile(fileext='.h5')
save_object('run-001/results.h5', bucket='my-bucket', file=tmp)

library(hdf5r)
f <- H5File$new(tmp)
results <- f[['results']]$read()
```

**In Nextflow (cloud profile):**

```groovy
// nextflow.config
profiles {
    cloud {
        workDir = 's3://my-bucket/nextflow-work'
        aws.region = 'eu-central-1'
        process.executor = 'awsbatch'
    }
}
```

No code changes needed — Nextflow handles S3 staging transparently.

---

## Protocol Comparison

| Protocol | Setup | Scale | Cross-machine | Best for |
|---|---|---|---|---|
| **Filesystem** | Zero | Local/HPC | ✅ (shared FS) | Default — most workflows |
| **HTTP** | Low | Small-medium | ✅ | Services, APIs |
| **S3** | Medium | Unlimited | ✅ | Cloud, large data |

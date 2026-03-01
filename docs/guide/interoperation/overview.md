# Interoperation Overview

## The Challenge

Isolated tools can't share memory. Each runs in its own environment. They need a **neutral layer** to exchange data — one that no tool "owns" and any language can read and write.

## Two Layers of Interoperation

```
┌──────────────┐    Data Format    ┌──────────────┐
│   Unit A     │ ──────────────── │   Unit B     │
│  (Python)    │  HDF5 / JSON /   │  (R / Julia) │
└──────────────┘  Zarr / NetCDF   └──────────────┘
                       │
              Transfer Protocol
              (filesystem / HTTP / S3)
```

**Layer 1 — Data Interchange Format:** *How is the data structured?*
Defines the schema, types, and layout of the data.

**Layer 2 — Data Exchange Protocol:** *How does the data move?*
Defines how Unit A's output becomes Unit B's input.

## Format Decision Tree

```
Is your data tabular?
├── Yes → CSV (simple), Parquet (large-scale)
└── No →
    Is it hierarchical / multi-dimensional arrays?
    ├── Yes → HDF5 or Zarr
    └── No →
        Is it structured config / metadata?
        └── Yes → JSON or YAML
```

## Protocol Decision Tree

```
Are units on the same machine / shared filesystem?
├── Yes → POSIX filesystem (just write a file)
└── No →
    Is the data large?
    ├── Yes → S3-compatible object storage
    └── No → HTTP REST API
```

::: tip Default recommendation
**HDF5 + filesystem** covers 80% of engineering workflow data exchange. Start here.
:::

## Interoperation Sections

- **[Data Interchange Formats →](/guide/interoperation/formats)** — HDF5, JSON, Zarr, and when to use each
- **[Data Exchange Protocols →](/guide/interoperation/protocols)** — Filesystem, HTTP, S3
- **[Defining I/O Interfaces →](/guide/interoperation/interfaces)** — Schema contracts between units

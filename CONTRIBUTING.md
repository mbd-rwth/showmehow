# SHOWME.how — Documentation Site

A VitePress documentation site for the SHOWME.how project.

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher

### Install & Run Locally

```bash
# Install dependencies
npm install

# Start dev server (hot reload)
npm run docs:dev
```

Open http://localhost:5173 in your browser.

### Build for Production

```bash
npm run docs:build
```

Static files are output to `docs/.vitepress/dist/`.

### Preview Production Build

```bash
npm run docs:preview
```

## Adding Content

### New Guide Page

1. Create `docs/guide/your-topic.md`
2. Add it to the sidebar in `docs/.vitepress/config.mjs`

### New Blog Post

1. Create `docs/blog/your-post-slug.md`
2. Add a link entry to `docs/blog/index.md`

### New Use Case

1. Create `docs/usecases/your-case.md`
2. Add it to the sidebar and `docs/usecases/index.md`

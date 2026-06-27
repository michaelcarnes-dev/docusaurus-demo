---
sidebar_position: 2
---

# Getting Started

## Prerequisites

- [Node.js](https://nodejs.org/) **24 or newer** (includes `npm`)

## Run locally

Install dependencies (first time only):

```bash
npm install
```

Start the local dev server with hot reload:

```bash
npm start
```

This opens [http://localhost:3000/docusaurus-demo/](http://localhost:3000/docusaurus-demo/).
Most edits are reflected live without restarting the server.

## Build locally

Generate the static production site into the `build/` folder:

```bash
npm run build
```

Preview that production build locally:

```bash
npm run serve
```

## How deployment works

Pushing to the `main` branch triggers the
[`Deploy to GitHub Pages`](https://github.com/michaelcarnes-dev/docusaurus-demo/actions)
workflow (`.github/workflows/deploy.yml`). It:

1. Checks out the repo and installs dependencies.
2. Runs `npm run build`.
3. Uploads the `build/` output and publishes it to GitHub Pages.

The published site lives at
**https://michaelcarnes-dev.github.io/docusaurus-demo/**.

:::tip One-time repo setup
In the repository, go to **Settings → Pages** and set **Source** to
**GitHub Actions**.
:::

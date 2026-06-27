---
sidebar_position: 4
---

# Build & Deployment

## Local commands

```bash
npm install      # first time only
npm start        # hot-reloading dev server at http://localhost:3000/docusaurus-demo/
npm run build    # static build into ./build (also the CI build step)
npm run serve    # serve the ./build output locally
npm run clear    # clear the Docusaurus cache (when the dev server misbehaves)
```

The build is the gate: because `onBrokenLinks` is `throw`, always confirm
`npm run build` passes before pushing changes that touch links or config.

## CI/CD pipeline

Deployment is **automatic**. Pushing to `main` triggers
[`.github/workflows/deploy.yml`](https://github.com/michaelcarnes-dev/docusaurus-demo/tree/main/.github/workflows/deploy.yml),
which has two jobs:

1. **Build** (`ubuntu-latest`, Node 24)
   - Checks out the repo (`fetch-depth: 0`).
   - Installs dependencies: `npm ci` when `package-lock.json` is committed,
     falling back to `npm install` otherwise.
   - Runs `npm run build`.
   - Uploads `build/` as a Pages artifact.
2. **Deploy** — publishes the artifact to GitHub Pages via
   `actions/deploy-pages`.

The workflow can also be run manually from the **Actions** tab
(`workflow_dispatch`). Concurrency is limited to one deployment at a time and
in-progress runs are never cancelled.

:::danger Don't deploy manually
Do **not** run `npm run deploy`. Deployment is handled entirely by the workflow
above; the local `deploy` script bypasses CI.
:::

## Dependencies & the lockfile

`package-lock.json` is committed and **authoritative** — CI installs with
`npm ci`. Keep it in sync with `package.json` when you change dependencies, but
don't regenerate it in an environment without registry access (e.g. a sandbox):
a fresh `npm install` there can strip the `resolved` / `integrity` fields and
break CI's `npm ci`.

The published site lives at **https://michaelcarnes-dev.github.io/docusaurus-demo/**.

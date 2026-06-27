# docusaurus-demo

A basic [Docusaurus](https://docusaurus.io/) site, built and deployed to
**GitHub Pages** with **GitHub Actions**.

🔗 **Live site:** https://michaelcarnes-dev.github.io/docusaurus-demo/

## Prerequisites

- [Node.js](https://nodejs.org/) **24 or newer** (includes `npm`)

> Node is required to build and run the site locally. Check your version with
> `node --version`.

## Run locally

```bash
npm install   # first time only
npm start     # starts a hot-reloading dev server
```

The dev server runs at http://localhost:3000/docusaurus-demo/.

## Build locally

```bash
npm run build   # outputs the static site to ./build
npm run serve   # serves the contents of ./build locally
```

## Deploy

Deployment is automatic. Pushing to `main` runs
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the
site and publishes `build/` to GitHub Pages.

### One-time repository setup

In the GitHub repo, go to **Settings → Pages** and set **Source** to
**GitHub Actions**. After the first workflow run completes, the site is live at
the URL above.

## Project structure

```
.
├── .github/workflows/deploy.yml   # CI: build + deploy to GitHub Pages
├── changelog/                     # Changelog entries (Docusaurus blog plugin)
├── docs/                          # Documentation pages
├── src/
│   ├── components/                # React components (homepage features)
│   ├── css/custom.css             # Global theme overrides
│   └── pages/index.js             # Homepage
├── static/img/                    # Static assets (logo, favicon)
├── docusaurus.config.js           # Site configuration
└── sidebars.js                    # Docs sidebar definition
```

## Configuration notes

Key values in [`docusaurus.config.js`](docusaurus.config.js) are set for this
repo. If you fork or rename it, update:

- `url` → `https://<your-user>.github.io`
- `baseUrl` → `/<your-repo>/`
- `organizationName` / `projectName`

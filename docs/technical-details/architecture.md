---
sidebar_position: 1
---

# Architecture & Stack

This site is a [Docusaurus](https://docusaurus.io/) 3 static site built with the
**classic preset**. It is plain JavaScript with `@ts-check` JSDoc annotations —
there is **no TypeScript**, no test framework, and no linter configured.

## Tech stack

| Concern           | Choice                                                            |
| ----------------- | ----------------------------------------------------------------- |
| Framework         | `@docusaurus/core` + `@docusaurus/preset-classic` (3.10.x)        |
| UI runtime        | React 18 (`react`, `react-dom`)                                   |
| Content format    | Markdown / MDX (`@mdx-js/react`)                                  |
| Search            | `@easyops-cn/docusaurus-search-local` (offline, build-time index) |
| Syntax highlight  | `prism-react-renderer` (GitHub light / Dracula dark)              |
| Hosting           | GitHub Pages, published by GitHub Actions                         |
| Node              | **24 or newer** (enforced via `engines` in `package.json`)        |

## Repository layout

```text
docusaurus-demo/
├── docs/                 # Documentation pages (this sidebar)
├── changelog/            # Changelog entries (blog plugin, served at /changelog)
├── src/
│   ├── pages/            # Standalone React pages (the homepage)
│   ├── components/       # React components (HomepageFeatures)
│   └── css/custom.css    # Global theme overrides
├── static/               # Assets copied verbatim to the site root
├── docusaurus.config.js  # Single source of truth (see Configuration)
├── sidebars.js           # Sidebar definition (auto-generated from docs/)
└── .github/workflows/    # CI: build + deploy to GitHub Pages
```

## Conventions

- **`onBrokenLinks: 'throw'`** — a broken internal link fails the build, which
  fails CI. Fix every relative link when you move or rename a doc.
- **Sidebar is auto-generated** from the `docs/` folder structure; control
  ordering with `sidebar_position` frontmatter and nesting with subfolders.
- **`docusaurus.config.js` is the single source of truth** — `organizationName`
  and `projectName` derive the URL, base path, and all GitHub/edit links.

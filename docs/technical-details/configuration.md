---
sidebar_position: 2
---

# Configuration

[`docusaurus.config.js`](https://github.com/michaelcarnes-dev/docusaurus-demo/tree/main/docusaurus.config.js)
is the single source of truth for the whole site.

## Identity drives everything

Two constants at the top of the config derive the production URL, the base path,
the GitHub Pages settings, and every `editUrl` / GitHub link:

```js
const organizationName = 'michaelcarnes-dev';
const projectName = 'docusaurus-demo';

url: `https://${organizationName}.github.io`,
baseUrl: `/${projectName}/`,
```

Because of this, **renaming or forking the repo means changing only those two
constants** — nothing else hard-codes the owner or repo name. Note the site is
served under the `/docusaurus-demo/` base path, not the site root.

## Classic preset

The `classic` preset wires up three content systems:

- **`docs`** — reads `docs/`, uses `sidebars.js`, and links each page back to
  GitHub via `editUrl`.
- **`blog` repurposed as a changelog** — `path` and `routeBasePath` point the
  blog plugin at the `changelog/` folder, served at `/changelog`.
- **`theme`** — loads global overrides from `src/css/custom.css`.

## Offline search

`@easyops-cn/docusaurus-search-local` builds a **static search index at build
time**, so there is no external search service.

:::warning Search needs a production build
The search index is generated during `npm run build`. Search does **not** work
under `npm start` (the dev server) — run `npm run build && npm run serve` to test
it locally.
:::

## Broken-link policy

```js
onBrokenLinks: 'throw',        // broken internal link → build fails → CI fails
onBrokenMarkdownLinks: 'warn', // broken markdown link → warning only
```

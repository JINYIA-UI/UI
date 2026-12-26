# JINYIA UI

Monorepo containing the Vue 3 component library, VuePress 2 theme, and starter CLI, styled with Tencent Blue (`#0052D9`) and CSS variables.

## Packages

| Package | Path | Description |
| --- | --- | --- |
| [`@jinyia-ui/ui`](./packages/ui) | `packages/ui` | 43 Vue 3 UI & layout components (`0.6.2`) |
| [`@jinyia-ui/vuepress-theme-jinyia`](./packages/vuepress-theme) | `packages/vuepress-theme` | VuePress 2 theme + `jinyia-docs` CLI (`0.1.2`) |
| [`@jinyia-ui/create-docs`](./packages/create-docs) | `packages/create-docs` | Interactive starter generator (`0.1.0`, supports `--minimal`) |

## Quick Start

Create a docs site with `package.json`, `docs/.vuepress/config.js`, site logo (`mark.png` / `favicon.png`), installation guide, 43 component pages, and theme token docs (pass `--minimal` for a bare starter):

```bash
npm create @jinyia-ui/docs my-docs
# or
pnpm create @jinyia-ui/docs my-docs

cd my-docs
npm install
npm run dev
```

Build static output to `docs/.vuepress/dist`:

```bash
npm run build
```

Use the component library in an existing Vue 3 project:

```bash
npm install @jinyia-ui/ui
# or
pnpm add @jinyia-ui/ui
# or
yarn add @jinyia-ui/ui
```

> If your default npm mirror (such as `registry.npmmirror.com`) lags behind a new release, append `--registry=https://registry.npmjs.org/`.

## Workspace Commands

```bash
npm install            # link workspace packages
npm run dev            # run documentation site
npm run build:ui       # build packages/ui/dist
npm run build:site     # build root docs site -> dist-site/
npm run build          # build library + docs site
npm run sync:template  # sync theme template -> packages/create-docs/template
npm run publish:ui     # publish @jinyia-ui/ui
npm run publish:theme  # publish @jinyia-ui/vuepress-theme-jinyia
npm run publish:create # publish @jinyia-ui/create-docs
```

## License

[MITNC-1.1](./LICENSE) (`LicenseRef-MITNC-1.1`, based on [the-shop/mitnc](https://github.com/the-shop/mitnc))

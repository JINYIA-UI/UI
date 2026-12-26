# JINYIA UI

Monorepo containing the Vue 3 component library, VuePress 2 theme, and starter CLI, styled with Tencent Blue (`#0052D9`) and CSS variables.

## Packages

| Package | Path | Description |
| --- | --- | --- |
| [`@jinyia-ui/ui`](./packages/ui) | `packages/ui` | 39 Vue 3 UI & layout components (`0.6.1`) |
| [`@jinyia-ui/vuepress-theme-jinyia`](./packages/vuepress-theme) | `packages/vuepress-theme` | VuePress 2 theme + `jinyia-docs` CLI (`0.1.2`) |
| [`@jinyia-ui/create-docs`](./packages/create-docs) | `packages/create-docs` | Starter project generator (`0.1.0`) |

## Quick Start

Create a complete, ready-to-publish docs site with `package.json`, `docs/.vuepress/config.js`, site logo (`mark.png` / `favicon.png`), installation guide, all 39 component pages, and theme token docs:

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

[MIT](./LICENSE)

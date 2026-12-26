<p align="center">
  <img src="./public/mark.png" alt="JINYIA UI" width="64" height="64" />
</p>

<h1 align="center">JINYIA UI</h1>

<p align="center">
  Vue 3 UI component library (45 components), VuePress 2 theme, and docs starter CLI.<br />
  Default accent color: Tencent Blue (<code>#0052D9</code> light / <code>#4582e6</code> dark).
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@jinyia-ui/ui"><img src="https://img.shields.io/npm/v/@jinyia-ui/ui?color=0052d9&label=npm" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/@jinyia-ui/ui"><img src="https://img.shields.io/npm/dm/@jinyia-ui/ui?color=0052d9&label=downloads" alt="npm downloads" /></a>
  <a href="https://vuejs.org/"><img src="https://img.shields.io/badge/vue-%5E3.4.0-42b883" alt="Vue 3" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MITNC--1.1-0f172a" alt="License MITNC-1.1" /></a>
</p>

## Packages

| Package | Version | Path | Description |
| --- | --- | --- | --- |
| [`@jinyia-ui/ui`](./packages/ui) | `0.6.2` | `packages/ui` | 45 Vue 3 UI & layout components styled with CSS variables |
| [`@jinyia-ui/vuepress-theme-jinyia`](./packages/vuepress-theme) | `0.1.3` | `packages/vuepress-theme` | VuePress 2 docs theme with bilingual `YLocaleSwitch` & `jinyia-docs` CLI |
| [`@jinyia-ui/create-docs`](./packages/create-docs) | `0.1.1` | `packages/create-docs` | Interactive starter CLI (`--minimal`, `--yes`, `--force`) |

## Installation

Requires `vue` `^3.4.0` and Node.js `>= 18`.

```bash
# pnpm
pnpm add @jinyia-ui/ui

# npm
npm install @jinyia-ui/ui

# yarn
yarn add @jinyia-ui/ui
```

> If a mirror registry (such as `registry.npmmirror.com`) lags behind a new release, append `--registry=https://registry.npmjs.org/`.

## Usage

### Global plugin

```js
// main.js
import { createApp } from 'vue'
import JinyiaUI from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'
import App from './App.vue'

createApp(App).use(JinyiaUI).mount('#app')
```

### On demand

```vue
<script setup>
import { ref } from 'vue'
import { YButton, YDatePicker, YInput, YSwitch } from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'

const name = ref('')
const date = ref('2026-12-26')
const enabled = ref(true)
</script>

<template>
  <YInput v-model="name" label="Project" clearable />
  <YDatePicker v-model="date" label="Release date" clearable />
  <YSwitch v-model="enabled" label="Alerts" show-label />
  <YButton>Save</YButton>
</template>
```

### Toast notifications

Mount `<YToastHost />` once at the root of your app (already mounted by `@jinyia-ui/vuepress-theme-jinyia`), then call `pushToast()`:

```js
import { pushToast } from '@jinyia-ui/ui'

pushToast({
  title: 'Saved',
  message: 'Changes are live.',
  tone: 'success',
})
```

## VuePress 2 Docs Starter

Scaffold a bilingual VuePress 2 site (English default at `/`, Chinese at `/zh/`) with `package.json`, `docs/.vuepress/config.js`, logo assets (`mark.png` / `favicon.png`), and docs for all 45 components:

```bash
# npm
npm create @jinyia-ui/docs my-docs

# pnpm
pnpm create @jinyia-ui/docs my-docs

# bare starter (home + guide only)
npm create @jinyia-ui/docs my-docs -- --minimal
```

Inside an existing project:

```bash
npx -p @jinyia-ui/vuepress-theme-jinyia jinyia-docs init
```

Start the dev server or build static files (`docs/.vuepress/dist`):

```bash
cd my-docs
npm install
npm run dev
npm run build
```

## Components (45)

| Category | Count | Components |
| --- | --- | --- |
| Elements | 7 | `YButton`, `YTabs`, `YBadge`, `YTag`, `YAvatar`, `YDivider`, `YKbd` |
| Forms | 11 | `YInput`, `YTextarea`, `YInputNumber`, `YPinInput`, `YRate`, `YFileDrop`, `YSelect`, `YSwitch`, `YCheckbox`, `YRadioGroup`, `YDatePicker` |
| Data Display | 11 | `YProgress`, `YAlert`, `YCard`, `YAccordion`, `YStat`, `YTable`, `YDescriptions`, `YTimeline`, `YSkeleton`, `YEmpty`, `YTree` |
| Navigation | 5 | `YBreadcrumb`, `YPagination`, `YSteps`, `YBackTop`, `YLocaleSwitch` |
| Overlays | 7 | `YDialog`, `YDrawer`, `YPopover`, `YDropdown`, `YTooltip`, `YToastHost`, `YCommandPalette` |
| Layouts | 4 | `YAppShell`, `YDocsLayout`, `YAdminLayout`, `YScrollbar` |

## Theming & Dark Mode

Override CSS variables after importing `@jinyia-ui/ui/style.css`:

```css
:root {
  --accent: #0052d9;
  --accent-hover: #366ef4;
  --button-primary: #0052d9;
  --button-primary-hover: #366ef4;
  --radius-md: 14px;
  --radius-lg: 20px;
}

:root[data-theme="night"] {
  --accent: #4582e6;
  --accent-hover: #699ef5;
}
```

Switch dark mode programmatically:

```js
import { useAppearance } from '@jinyia-ui/ui'

const { theme, toggleTheme } = useAppearance()
// theme.value is 'paper' (light) or 'night' (dark)
```

## Repository Structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml
│   │   └── feature_request.yml
│   └── pull_request_template.md
├── packages/
│   ├── ui/                    # @jinyia-ui/ui (45 Vue 3 components)
│   │   ├── src/components/ui/
│   │   ├── src/composables/
│   │   ├── src/styles/
│   │   ├── src/lib.js
│   │   └── vite.config.js
│   ├── vuepress-theme/        # @jinyia-ui/vuepress-theme-jinyia
│   │   ├── src/cli/           # jinyia-docs CLI
│   │   ├── src/client/        # Layout, NotFound, theme styles
│   │   ├── src/node/          # Theme entry
│   │   └── template/          # Bilingual VuePress starter template
│   └── create-docs/           # @jinyia-ui/create-docs initializer
│       ├── index.js
│       └── template/          # Synced from packages/vuepress-theme/template
├── public/                    # favicon.png, mark.png
├── src/                       # Showcase documentation site (Vite + Vue Router)
├── .editorconfig
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE                    # MITNC-1.1
├── package.json
└── vite.config.js
```

## Development

```bash
npm install            # link workspace packages
npm run dev            # start showcase docs site
npm run build:ui       # build packages/ui/dist
npm run build:site     # build showcase docs site -> dist-site/
npm run build          # build library + showcase site
npm run sync:template  # sync theme template -> packages/create-docs/template
npm run publish:ui     # publish @jinyia-ui/ui
npm run publish:theme  # publish @jinyia-ui/vuepress-theme-jinyia
npm run publish:create # publish @jinyia-ui/create-docs
```

See [CONTRIBUTING.md](./CONTRIBUTING.md) and [CHANGELOG.md](./CHANGELOG.md).

## License

[MITNC-1.1](./LICENSE) (`LicenseRef-MITNC-1.1`, based on [the-shop/mitnc](https://github.com/the-shop/mitnc)) — Source-Available License (not OSI Open Source).

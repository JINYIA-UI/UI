<p align="center">
  <img src="./public/mark.png" alt="JINYIA UI" width="64" height="64" />
</p>

<h1 align="center">JINYIA UI</h1>

<p align="center">
  Jinyia UI — A Modern Vue 3 Component Library.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@jinyia-ui/ui"><img src="https://img.shields.io/npm/v/@jinyia-ui/ui?color=0052d9&label=npm" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/@jinyia-ui/ui"><img src="https://img.shields.io/npm/dm/@jinyia-ui/ui?color=0052d9&label=downloads" alt="npm downloads" /></a>
  <a href="https://vuejs.org/"><img src="https://img.shields.io/badge/vue-3.x-42b883" alt="Vue 3" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-0f172a" alt="License MIT" /></a>
</p>

<p align="center">
  <a href="https://jinyiaui.com/#/">Live Showcase & Docs</a> ·
  <a href="https://jinyiaui.com/#/docs">Getting Started</a> ·
  <a href="https://github.com/JINYIA-UI/VuePress-theme-jinyia">VuePress 2 Theme</a> ·
  <a href="./CHANGELOG.md">Changelog</a>
</p>

## Documentation & Live Showcase

Visit **[https://jinyiaui.com/#/](https://jinyiaui.com/#/)** to browse all 64 interactive components, live theming previews, installation guides, and VuePress 2 tutorials.

## Packages

| Package | Version | Path | Description |
| --- | --- | --- | --- |
| [`@jinyia-ui/ui`](./packages/ui) | `0.6.4` | `packages/ui` | 64 Vue 3 UI, form, chart, overlay, and layout components |
| [`@jinyia-ui/vuepress-theme-jinyia`](./packages/vuepress-theme) | `0.1.5` | `packages/vuepress-theme` | VuePress 2 docs theme with Waline/Giscus comments ([repo](https://github.com/JINYIA-UI/VuePress-theme-jinyia)) |
| [`@jinyia-ui/create-docs`](./packages/create-docs) | `0.1.3` | `packages/create-docs` | Interactive starter CLI (`--minimal`, `--yes`, `--force`) |

## Installation

```bash
# npm
npm install @jinyia-ui/ui

# pnpm
pnpm add @jinyia-ui/ui

# yarn
yarn add @jinyia-ui/ui
```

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

Mount `<YToastHost />` once at your root component (included by default in `@jinyia-ui/vuepress-theme-jinyia`), then call `pushToast()`:

```js
import { pushToast } from '@jinyia-ui/ui'

pushToast({
  title: 'Saved',
  message: 'Changes are live.',
  tone: 'success',
})
```

## VuePress 2 Docs Starter

The VuePress theme is maintained in its own repository at [JINYIA-UI/VuePress-theme-jinyia](https://github.com/JINYIA-UI/VuePress-theme-jinyia). You can scaffold a bilingual docs site (English default at `/`, Chinese at `/zh/`) with:

```bash
# npm
npm create @jinyia-ui/docs my-docs

# pnpm
pnpm create @jinyia-ui/docs my-docs

# bare starter (home + guide only)
npm create @jinyia-ui/docs my-docs -- --minimal

# single-language Chinese starter with Waline comments
npm create @jinyia-ui/docs my-docs -- --lang zh --comment waline --waline-url https://comment.example.com --install
```

Inside an existing project:

```bash
npx -p @jinyia-ui/vuepress-theme-jinyia jinyia-docs init
npx -p @jinyia-ui/vuepress-theme-jinyia jinyia-docs add guide/deploy
```

Start locally or build static files into `docs/.vuepress/dist`:

```bash
cd my-docs
npm install
npm run dev
npm run build
```

## Previews

| Documentation Theme | Admin Dashboard |
| --- | --- |
| ![Documentation theme preview](./public/preview-docs.png) | ![Admin dashboard preview](./public/preview-admin.png) |

## Components (64)

| Category | Count | Components |
| --- | --- | --- |
| Elements | 8 | `YButton`, `YTabs`, `YBadge`, `YTag`, `YAvatar`, `YDivider`, `YKbd`, `YSegmented` |
| Forms | 17 | `YInput`, `YTextarea`, `YInputNumber`, `YPinInput`, `YRate`, `YFileDrop`, `YSelect`, `YSwitch`, `YCheckbox`, `YRadioGroup`, `YDatePicker`, `YColorPicker`, `YTimePicker`, `YSlider`, `YTagInput`, `YTransfer`, `YCascader` |
| Data Display | 21 | `YProgress`, `YAlert`, `YCard`, `YAccordion`, `YStat`, `YTable`, `YDescriptions`, `YTimeline`, `YSkeleton`, `YEmpty`, `YTree`, `YCarousel`, `YCodeBlock`, `YImage`, `YResult`, `YLineChart`, `YBarChart`, `YGantt`, `YDonutChart`, `YCalendar`, `YRadarChart` |
| Navigation | 5 | `YBreadcrumb`, `YPagination`, `YSteps`, `YBackTop`, `YLocaleSwitch` |
| Overlays | 8 | `YDialog`, `YDrawer`, `YPopover`, `YDropdown`, `YTooltip`, `YToastHost`, `YCommandPalette`, `YContextMenu` |
| Layouts | 5 | `YAppShell`, `YDocsLayout`, `YAdminLayout`, `YScrollbar`, `YWatermark` |

## Repository Structure

```text
├── packages/
│   ├── ui/                 # @jinyia-ui/ui (64 Vue 3 components)
│   ├── vuepress-theme/     # @jinyia-ui/vuepress-theme-jinyia
│   └── create-docs/        # @jinyia-ui/create-docs starter CLI
├── public/                 # Site mark, favicon, and preview images
├── src/                    # Showcase docs site (Vite + Vue 3)
├── CHANGELOG.md
├── CONTRIBUTING.md
└── LICENSE
```
## Contributing

Contributions are welcome! If you would like to improve JINYIA-UI,
please read our [Contributing Guide](./CONTRIBUTING.md) before
submitting an issue or pull request.

## Local Development

```bash
npm install
npm run dev         # Start the showcase docs site
npm run build:ui    # Build @jinyia-ui/ui library bundle
npm run build:site  # Build showcase site to dist-site/
npm run build       # Build both library and showcase site
```

## License

[MIT](./LICENSE) © 2026 JINYIA UI

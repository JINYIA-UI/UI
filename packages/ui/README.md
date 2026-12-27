<p align="center">
  <img src="https://raw.githubusercontent.com/JINYIA-UI/UI/ui/public/mark.png" alt="JINYIA UI" width="64" height="64" />
</p>

<h1 align="center">JINYIA UI</h1>

<p align="center">
  Jinyia UI — A Modern Vue 3 Component Library.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@jinyia-ui/ui"><img src="https://img.shields.io/npm/v/@jinyia-ui/ui?color=0052d9&label=npm" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/@jinyia-ui/ui"><img src="https://img.shields.io/npm/dm/@jinyia-ui/ui?color=0052d9&label=downloads" alt="npm downloads" /></a>
  <a href="https://vuejs.org/"><img src="https://img.shields.io/badge/vue-3.x-42b883" alt="Vue 3" /></a>
  <a href="https://github.com/JINYIA-UI/UI/blob/ui/LICENSE"><img src="https://img.shields.io/badge/license-MIT-0f172a" alt="License MIT" /></a>
</p>

<p align="center">
  <a href="https://jinyiaui.com/#/">Live Showcase & Docs</a> ·
  <a href="https://jinyiaui.com/#/docs">Getting Started</a> ·
  <a href="https://github.com/JINYIA-UI/UI">GitHub</a> ·
  <a href="https://github.com/JINYIA-UI/VuePress-theme-jinyia">VuePress 2 Theme</a> ·
  <a href="https://github.com/JINYIA-UI/UI/blob/ui/CHANGELOG.md">Changelog</a>
</p>

## Documentation & Live Showcase

Visit **[https://jinyiaui.com/#/](https://jinyiaui.com/#/)** to browse all 64 interactive components, live theming previews, installation guides, and VuePress 2 tutorials.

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

## Theming

Override CSS variables after importing `@jinyia-ui/ui/style.css`:

```css
:root {
  --accent: #0052d9;
  --accent-hover: #366ef4;
  --button-primary: #0052d9;
  --button-primary-hover: #366ef4;
}
```

Set `data-theme="night"` on `<html>` or call `useAppearance().toggleTheme()` for dark mode.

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

## Previews

| Documentation Theme | Admin Dashboard |
| --- | --- |
| ![Documentation theme preview](https://raw.githubusercontent.com/JINYIA-UI/UI/ui/public/preview-docs.png) | ![Admin dashboard preview](https://raw.githubusercontent.com/JINYIA-UI/UI/ui/public/preview-admin.png) |

## Components (64)

| Category | Count | Components |
| --- | --- | --- |
| Elements | 8 | `YButton`, `YTabs`, `YBadge`, `YTag`, `YAvatar`, `YDivider`, `YKbd`, `YSegmented` |
| Forms | 17 | `YInput`, `YTextarea`, `YInputNumber`, `YPinInput`, `YRate`, `YFileDrop`, `YSelect`, `YSwitch`, `YCheckbox`, `YRadioGroup`, `YDatePicker`, `YColorPicker`, `YTimePicker`, `YSlider`, `YTagInput`, `YTransfer`, `YCascader` |
| Data Display | 21 | `YProgress`, `YAlert`, `YCard`, `YAccordion`, `YStat`, `YTable`, `YDescriptions`, `YTimeline`, `YSkeleton`, `YEmpty`, `YTree`, `YCarousel`, `YCodeBlock`, `YImage`, `YResult`, `YLineChart`, `YBarChart`, `YGantt`, `YDonutChart`, `YCalendar`, `YRadarChart` |
| Navigation | 5 | `YBreadcrumb`, `YPagination`, `YSteps`, `YBackTop`, `YLocaleSwitch` |
| Overlays | 8 | `YDialog`, `YDrawer`, `YPopover`, `YDropdown`, `YTooltip`, `YToastHost`, `YCommandPalette`, `YContextMenu` |
| Layouts | 5 | `YAppShell`, `YDocsLayout`, `YAdminLayout`, `YScrollbar`, `YWatermark` |

## License

[MIT](https://github.com/JINYIA-UI/UI/blob/ui/LICENSE) © 2026 JINYIA UI

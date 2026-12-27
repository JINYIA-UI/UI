# @jinyia-ui/ui

Jinyia UI — A Modern Vue 3 Component Library.

- Live Showcase & Docs: [https://jinyiaui.com/#/](https://jinyiaui.com/#/)
- GitHub: [JINYIA-UI/UI](https://github.com/JINYIA-UI/UI)
- VuePress theme: `@jinyia-ui/vuepress-theme-jinyia`
- Docs starter CLI: `@jinyia-ui/create-docs`

## Install

```bash
# npm
npm install @jinyia-ui/ui

# pnpm
pnpm add @jinyia-ui/ui

# yarn
yarn add @jinyia-ui/ui
```

## Usage

Global registration:

```js
import { createApp } from 'vue'
import JinyiaUI from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'
import App from './App.vue'

createApp(App).use(JinyiaUI).mount('#app')
```

On-demand import:

```vue
<script setup>
import { ref } from 'vue'
import { YButton, YInput, YAppShell } from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'

const text = ref('')
</script>
```

## Toast Notifications

Mount `<YToastHost />` once at the root of your app, then trigger notifications with `pushToast()`:

```js
import { pushToast } from '@jinyia-ui/ui'

pushToast({
  title: 'Saved',
  message: 'Your changes are live.',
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

## Docs Site Starter

Scaffold a VuePress 2 documentation site preloaded with 64 component pages and the site logo (pass `--minimal` for a bare starter):

```bash
npm create @jinyia-ui/docs my-docs
```

## Components (64)

- **Elements (8)**: `YButton`, `YTabs`, `YBadge`, `YTag`, `YAvatar`, `YDivider`, `YKbd`, `YSegmented`
- **Forms (17)**: `YInput`, `YTextarea`, `YInputNumber`, `YPinInput`, `YRate`, `YFileDrop`, `YSelect`, `YSwitch`, `YCheckbox`, `YRadioGroup`, `YDatePicker`, `YColorPicker`, `YTimePicker`, `YSlider`, `YTagInput`, `YTransfer`, `YCascader`
- **Data Display (21)**: `YProgress`, `YAlert`, `YCard`, `YAccordion`, `YStat`, `YTable`, `YDescriptions`, `YTimeline`, `YSkeleton`, `YEmpty`, `YTree`, `YCarousel`, `YCodeBlock`, `YImage`, `YResult`, `YLineChart`, `YBarChart`, `YGantt`, `YDonutChart`, `YCalendar`, `YRadarChart`
- **Navigation (5)**: `YBreadcrumb`, `YPagination`, `YSteps`, `YBackTop`, `YLocaleSwitch`
- **Overlays (8)**: `YDialog`, `YDrawer`, `YPopover`, `YDropdown`, `YTooltip`, `YToastHost`, `YCommandPalette`, `YContextMenu`
- **Layouts (5)**: `YAppShell`, `YDocsLayout`, `YAdminLayout`, `YScrollbar`, `YWatermark`

## License

[MIT](./LICENSE)

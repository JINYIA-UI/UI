# @jinyia-ui/ui

Vue 3 UI components and page layouts using Tencent Blue (`#0052D9`) and CSS variables.

- GitHub: [JINYIA-UI/ui](https://github.com/JINYIA-UI/ui)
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

Requires `vue` `^3.4.0`.

> If a mirror registry (such as `registry.npmmirror.com`) has not synced the latest version yet, install from the official registry:
> `npm install @jinyia-ui/ui --registry=https://registry.npmjs.org/`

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

Scaffold a full VuePress 2 documentation site preloaded with all 39 component pages and the site logo:

```bash
npm create @jinyia-ui/docs my-docs
```

## Components (39)

- **Elements (7)**: `YButton`, `YTabs`, `YBadge`, `YTag`, `YAvatar`, `YDivider`, `YKbd`
- **Forms (10)**: `YInput`, `YTextarea`, `YInputNumber`, `YPinInput`, `YRate`, `YFileDrop`, `YSelect`, `YSwitch`, `YCheckbox`, `YRadioGroup`
- **Data Display (10)**: `YProgress`, `YAlert`, `YCard`, `YAccordion`, `YStat`, `YTable`, `YDescriptions`, `YTimeline`, `YSkeleton`, `YEmpty`
- **Navigation (3)**: `YBreadcrumb`, `YPagination`, `YSteps`
- **Overlays (6)**: `YDialog`, `YDrawer`, `YPopover`, `YDropdown`, `YTooltip`, `YToastHost`
- **Layouts (3)**: `YAppShell`, `YDocsLayout`, `YAdminLayout`

## License

[MIT](./LICENSE)

# @jinyia-ui/ui

A clean blue-and-white Vue 3 UI component library with light and dark mode, keyboard navigation, and plain CSS variable theming.

- Repository: [github.com/JINYIA-UI/ui](https://github.com/JINYIA-UI/ui)
- Package: `@jinyia-ui/ui`

## Installation

```bash
npm install @jinyia-ui/ui
```

> Vue `^3.4.0` is required as a peer dependency.

## Quick Start

### Register all components

```js
import { createApp } from 'vue'
import JinyiaUI from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'
import App from './App.vue'

createApp(App).use(JinyiaUI).mount('#app')
```

### Import on demand

```vue
<script setup>
import { ref } from 'vue'
import { YButton, YInput, YSwitch } from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'

const name = ref('')
const alerts = ref(true)
</script>

<template>
  <YInput v-model="name" label="Name" clearable />
  <YSwitch v-model="alerts" label="Alerts" show-label />
  <YButton>Save</YButton>
</template>
```

### Using Toast Notifications

Mount `<YToastHost />` once at the root of your app (for example in `App.vue`), then trigger notifications from anywhere:

```js
import { pushToast } from '@jinyia-ui/ui'

pushToast({
  title: 'Saved',
  message: 'Your changes are live.',
  tone: 'success',
})
```

## Components

| Group | Component | Description |
| --- | --- | --- |
| Elements | `YButton` | Five variants (`ink`, `outline`, `paper`, `quiet`, `danger`), three sizes, disabled, and loading spinner |
| Elements | `YTabs` | Segmented switcher with smooth sliding pill, disabled items, and arrow-key navigation |
| Elements | `YBadge` | Compact 8px rounded label in five muted colors |
| Forms | `YInput` | Text input with label, hint, error state, `clearable`, `showCount`, and prefix/suffix slots |
| Forms | `YSelect` | Accessible dropdown menu with keyboard navigation and disabled options |
| Forms | `YSwitch` | Pill toggle with two sizes and clickable label |
| Forms | `YCheckbox` | Rounded checkbox with title, description, and full-row click target |
| Data Display | `YProgress` | Circular ring or interactive draggable capsule slider with keyboard support |
| Data Display | `YAlert` | Soft inline status banner with optional title, compact mode, and dismiss button |
| Data Display | `YEmpty` | Placeholder state with optional action slot |
| Overlays | `YDialog` | Modal dialog with focus trap, Escape key, scroll-lock counting, and mobile bottom sheet |
| Overlays | `YToastHost` | Dark bottom notification stack (up to 4 items), pauses timer on hover or focus |

## Theming

Override CSS variables after importing `@jinyia-ui/ui/style.css`:

```css
:root {
  --accent: #2563eb;
  --accent-hover: #1d4ed8;
  --button-primary: #2563eb;
  --button-primary-hover: #1d4ed8;
  --radius-md: 14px;
  --radius-lg: 20px;
}
```

Switch to dark mode by setting `data-theme="night"` on `<html>`:

```js
import { useAppearance } from '@jinyia-ui/ui'

const { theme, toggleTheme } = useAppearance()
```

## Local Development

```bash
npm install
npm run dev         # Start the documentation site
npm run build       # Build the library into dist/
npm run build:site  # Build the documentation site into dist-site/
```

## Publishing

```bash
npm login --registry=https://registry.npmjs.org/
npm publish --access public
```

## License

[MIT](./LICENSE)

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
import { YButton, YInput, YSwitch, YAccordion } from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'

const name = ref('')
const alerts = ref(true)
</script>
```

## Components (18)

| Group | Component | Description |
| --- | --- | --- |
| Elements | `YButton` | Five variants, three sizes, disabled, and loading spinner |
| Elements | `YTabs` | Segmented switcher with smooth sliding pill and keyboard navigation |
| Elements | `YBadge` | Compact 8px rounded label in five muted colors |
| Elements | `YTag` | Removable chip for keywords and filters |
| Elements | `YAvatar` | Image avatar with automatic initials fallback |
| Forms | `YInput` | Text input with `clearable`, `showCount`, and validation state |
| Forms | `YTextarea` | Multi-line text input with counter and validation |
| Forms | `YSelect` | Accessible dropdown menu with keyboard navigation |
| Forms | `YSwitch` | Pill toggle with two sizes and clickable label |
| Forms | `YCheckbox` | Rounded checkbox with title and optional description |
| Forms | `YRadioGroup` | Single-choice group with vertical/horizontal layouts |
| Data Display | `YProgress` | Circular ring or interactive draggable capsule slider |
| Data Display | `YAlert` | Soft inline status banner with optional dismiss button |
| Data Display | `YCard` | Structured card with header, extra, body, and footer slots |
| Data Display | `YAccordion` | Expandable panel supporting single or multiple mode |
| Data Display | `YEmpty` | Placeholder state with optional action slot |
| Overlays | `YDialog` | Modal dialog with focus trap, Escape key, and scroll-lock counting |
| Overlays | `YToastHost` | Dark bottom notification stack with pause-on-hover |

## Local Development

```bash
npm install
npm run dev         # Start the documentation site
npm run build       # Build the library into dist/
npm run build:site  # Build the documentation site into dist-site/
```

## License

[MIT](./LICENSE)

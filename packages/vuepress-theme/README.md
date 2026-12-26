# @jinyia-ui/vuepress-theme-jinyia

VuePress 2 theme using `@jinyia-ui/ui` and Tencent Blue (`#0052D9`). All 43 `@jinyia-ui/ui` components are registered globally in Markdown by default.

## Quick Scaffold (Recommended)

Generate a complete, ready-to-publish documentation site including `package.json`, logo assets (`mark.png` / `favicon.png`), installation guide, all 39 component pages, and theme token docs:

```bash
npm create @jinyia-ui/docs my-docs
# or inside an existing project
npx -p @jinyia-ui/vuepress-theme-jinyia jinyia-docs init

cd my-docs
npm install
npm run dev
```

Build static files to `docs/.vuepress/dist`:

```bash
npm run build
```

> If your default npm mirror has not synced a new release yet, append `--registry=https://registry.npmjs.org/`.

## Manual Install

```bash
npm install -D vuepress@next @vuepress/bundler-vite@next vue @jinyia-ui/vuepress-theme-jinyia @jinyia-ui/ui
```

## Configure

Place `mark.png` and `favicon.png` inside `docs/.vuepress/public/`, then configure `docs/.vuepress/config.js`:

```js
import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { jinyiaTheme } from '@jinyia-ui/vuepress-theme-jinyia'

export default defineUserConfig({
  bundler: viteBundler(),
  title: 'JINYIA UI',
  head: [
    ['link', { rel: 'icon', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
  ],
  theme: jinyiaTheme({
    brand: 'JINYIA UI',
    logo: '/mark.png',
    repo: 'https://github.com/JINYIA-UI/ui',
    navbar: [
      { text: 'Guide', link: '/guide/' },
      { text: 'Components', link: '/components/' },
      { text: 'Theme', link: '/theme/' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Guide',
          children: [
            { text: 'Getting Started', link: '/guide/' },
            { text: 'Components', link: '/components/' },
            { text: 'Theme', link: '/theme/' },
          ],
        },
      ],
    },
    footer: 'MITNC-1.1',
  }),
})
```

## Home Page Frontmatter

`docs/README.md`:

```yaml
---
home: true
heroImage: /mark.png
heroAlt: JINYIA UI
heroBadge: v0.6.2 · 43 Components
heroText: JINYIA UI
tagline: "Vue 3 components and docs theme styled with #0052D9."
installCommand: npm install @jinyia-ui/ui
actions:
  - text: Get Started
    link: /guide/
  - text: Components
    link: /components/
    type: secondary
features:
  - title: Tencent Blue
    details: "Shared #0052D9 palette with light and dark modes."
  - title: Components included
    details: Use YButton, YTabs, YAlert, and other components in Markdown.
  - title: Auto TOC & Pager
    details: Generates page outline and previous/next links from config.
---
```

## Scaffolded Files

```text
my-docs/
├── package.json
├── .gitignore
└── docs/
    ├── .vuepress/
    │   ├── config.js
    │   └── public/
    │       ├── favicon.png
    │       └── mark.png
    ├── README.md
    ├── guide/
    │   └── README.md
    ├── components/
    │   ├── README.md
    │   ├── elements.md
    │   ├── forms.md
    │   ├── data-display.md
    │   ├── navigation.md
    │   ├── overlays.md
    │   └── layouts.md
    └── theme/
        └── README.md
```

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `brand` | `string` | site title | Header brand label |
| `logo` | `string` | `''` | Header logo URL (passed through `withBase`) |
| `navbar` | `Array` | `[]` | Top navigation items (`{ text, link }`) |
| `sidebar` | `Array \| Object` | `{}` | Sidebar groups or path-prefix map |
| `repo` | `string` | `''` | Repository link button in header |
| `repoLabel` | `string` | `'GitHub'` | Label for the repository button |
| `footer` | `string` | `''` | Footer text |
| `darkMode` | `boolean` | `true` | Show light/dark mode toggle |
| `toc` | `boolean` | `true` | Show right-hand page outline |
| `prevNext` | `boolean` | `true` | Show previous/next page cards |
| `accentColor` | `string` | `''` | Override `--accent` / `--button-primary` |
| `registerComponents` | `boolean` | `true` | Globally register `@jinyia-ui/ui` |

## License

[MITNC-1.1](./LICENSE) (`LicenseRef-MITNC-1.1`, based on [the-shop/mitnc](https://github.com/the-shop/mitnc))

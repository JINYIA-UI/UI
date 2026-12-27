<p align="center">
  <img src="https://raw.githubusercontent.com/JINYIA-UI/UI/ui/public/mark.png" alt="JINYIA UI" width="64" height="64" />
</p>

<h1 align="center">@jinyia-ui/create-docs</h1>

<p align="center">
  Create a VuePress 2 documentation site with <code>@jinyia-ui/vuepress-theme-jinyia</code>, <code>@jinyia-ui/ui</code>, site logo assets, and docs for 64 components.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@jinyia-ui/create-docs"><img src="https://img.shields.io/npm/v/@jinyia-ui/create-docs?color=0052d9&label=npm" alt="npm version" /></a>
  <a href="https://github.com/JINYIA-UI/UI"><img src="https://img.shields.io/badge/ui-64%20components-0052d9" alt="64 components" /></a>
  <a href="https://github.com/JINYIA-UI/UI/blob/ui/LICENSE"><img src="https://img.shields.io/badge/license-MIT-0f172a" alt="License MIT" /></a>
</p>

<p align="center">
  <a href="https://jinyiaui.com/#/">Live Showcase & Docs</a> ·
  <a href="https://jinyiaui.com/#/vuepress">Theme Guide</a> ·
  <a href="https://github.com/JINYIA-UI/UI">UI Repository</a> ·
  <a href="https://github.com/JINYIA-UI/VuePress-theme-jinyia">VuePress 2 Theme</a>
</p>

## Previews

| Documentation Theme | Admin Dashboard |
| --- | --- |
| ![Documentation theme preview](https://raw.githubusercontent.com/JINYIA-UI/UI/ui/public/preview-docs.png) | ![Admin dashboard preview](https://raw.githubusercontent.com/JINYIA-UI/UI/ui/public/preview-admin.png) |

## Usage

```bash
# npm
npm create @jinyia-ui/docs my-docs

# pnpm
pnpm create @jinyia-ui/docs my-docs

# single-language Chinese starter with Waline comments + auto install
npm create @jinyia-ui/docs my-docs -- --lang zh --comment waline --waline-url https://comment.example.com --install

# bare starter (home + guide only)
npm create @jinyia-ui/docs my-docs -- --minimal
```

Then start the dev server or build static files into `docs/.vuepress/dist`:

```bash
cd my-docs
npm install
npm run dev
npm run build
```

To initialize inside the current directory:

```bash
npm create @jinyia-ui/docs .
```

### CLI Options

| Flag | Description |
| --- | --- |
| `--title <name>` | Set site title & brand name |
| `--lang <both\|en\|zh>` | Bilingual (default) or single-language template |
| `--comment <none\|waline\|giscus>` | Pre-configure Waline or Giscus comments |
| `--waline-url <url>` | Set Waline `serverURL` |
| `--repo <url>` | Set GitHub repository URL |
| `--minimal` | Generate minimal starter (home + guide only) |
| `--install` | Automatically run package manager install |
| `--yes, -y` / `--force` | Skip prompts / overwrite existing files |

## Generated Structure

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
    ├── vuepress/
    │   └── README.md
    ├── theme/
    │   └── README.md
    └── zh/
```

## License

[MIT](https://github.com/JINYIA-UI/UI/blob/ui/LICENSE) © 2026 JINYIA UI

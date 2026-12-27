# @jinyia-ui/create-docs

Create a VuePress 2 documentation site with `@jinyia-ui/vuepress-theme-jinyia`, `@jinyia-ui/ui`, site logo assets, `package.json` scripts, and docs for 64 components. Supports interactive prompts, `--minimal`, `--yes`, and `--force`.

- Live Showcase & Docs: [https://jinyiaui.com/#/](https://jinyiaui.com/#/)

## Usage

```bash
npm create @jinyia-ui/docs my-docs
# or
pnpm create @jinyia-ui/docs my-docs
```

Then start the dev server or build for deployment:

```bash
cd my-docs
npm install
npm run dev
# build static site -> docs/.vuepress/dist
npm run build
```

To initialize inside the current directory:

```bash
npm create @jinyia-ui/docs .
```

Pass `--minimal` for a starter with only the home page, guide, logo, and config. Pass `--yes` (`-y`) to skip interactive prompts. Pass `--force` to overwrite existing template files.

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
    └── theme/
        └── README.md
```

## License

[MIT](./LICENSE)

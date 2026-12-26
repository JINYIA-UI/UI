# @jinyia-ui/create-docs

Create a VuePress 2 documentation site with `@jinyia-ui/vuepress-theme-jinyia`, `@jinyia-ui/ui`, site logo assets, `package.json` scripts, and docs for 43 components. Supports interactive prompts, `--minimal`, `--yes`, and `--force`.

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

> If your default npm mirror has not synced a new release yet, append `--registry=https://registry.npmjs.org/`.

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

[MITNC-1.1](./LICENSE) (`LicenseRef-MITNC-1.1`, based on [the-shop/mitnc](https://github.com/the-shop/mitnc))

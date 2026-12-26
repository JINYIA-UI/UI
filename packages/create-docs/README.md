# @jinyia-ui/create-docs

Create a ready-to-publish VuePress 2 documentation site with `@jinyia-ui/vuepress-theme-jinyia`, `@jinyia-ui/ui`, site logo assets, `package.json` scripts, and docs for all 39 components.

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

Pass `--force` to overwrite existing template files.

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

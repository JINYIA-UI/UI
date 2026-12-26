# Contributing

Thanks for contributing to JINYIA UI.

## Local Setup

```bash
git clone git@github.com:JINYIA-UI/ui.git
cd ui
npm install
npm run dev
```

## Conventions

- Use Vue 3 `<script setup>` SFCs without inline `<svg>` icon sets or decorative left status dots.
- Keep colors mapped to CSS variables in `packages/ui/src/styles/tokens.css` (default Tencent Blue `#0052d9` light / `#4582e6` dark).
- Guard `<Teleport to="body">` with a client `mounted` flag so VuePress 2 SSR hydrates cleanly.
- After editing files inside `packages/vuepress-theme/template/`, run `npm run sync:template` to mirror them to `packages/create-docs/template/`.

## Verify Before Opening a PR

```bash
npm run sync:template
npm run build
```

Both `@jinyia-ui/ui` (`packages/ui/dist`) and the showcase site (`dist-site/`) must build with zero errors.

## Commits & PRs

Use concise conventional commit subjects (e.g. `feat: add YDatePicker`, `fix: guard YPopover teleport in SSR`, `docs: update README`).

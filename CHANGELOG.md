# Changelog

## 0.6.2 (2026-12-26)

### `@jinyia-ui/ui` (`0.6.2`)
- Added 6 components (39 -> 45): `YDatePicker`, `YTree`, `YBackTop`, `YCommandPalette`, `YLocaleSwitch`, and `YScrollbar` (`container` and `page` modes).
- Added `logo` prop to `YAdminLayout` and removed single-letter icon placeholder boxes in `YAdminLayout`.
- Exported all newly added components from `src/lib.js` and `src/components/ui/index.js`.
- Switched license to `MITNC-1.1` (`LicenseRef-MITNC-1.1`).

### `@jinyia-ui/vuepress-theme-jinyia` (`0.1.3`)
- Redesigned Home Hero to a left-aligned 2-column layout with full-viewport height on desktop and inline `heroCode` panel.
- Added `themeOptions.locales` support with top-right `YLocaleSwitch` dropdown.
- Updated starter template to English default (`/`) and Chinese (`/zh/`), bundled `mark.png` and `favicon.png`, and added docs for all 45 components.
- Upgraded `jinyia-docs` CLI with interactive prompts, `--minimal`, `--yes`, `--force`, and package manager auto-detection.

### `@jinyia-ui/create-docs` (`0.1.1`)
- Synced bilingual starter template and logo assets from `@jinyia-ui/vuepress-theme-jinyia`.
- Added interactive prompts, `--minimal` bilingual starter preset, `--yes`, `--force`, and package manager detection.

## 0.6.1
- Published initial monorepo structure with 39 Vue 3 components and `@jinyia-ui/vuepress-theme-jinyia`.

# 安装与上手

本模板基于 VuePress 2 与 `@jinyia-ui/vuepress-theme-jinyia` 构建，包含站点 Logo、43 个组件文档与主题变量页。加 `--minimal` 可生成仅含首页和指南的精简版。

## 环境要求

- Node.js `>= 18`
- Vue `^3.4.0`

## 安装组件库

在现有 Vue 3 项目中安装 `@jinyia-ui/ui`：

```bash
# npm
npm install @jinyia-ui/ui

# pnpm
pnpm add @jinyia-ui/ui

# yarn
yarn add @jinyia-ui/ui
```

<YAlert tone="info" title="国内镜像同步延迟">如果默认源（如 <code>registry.npmmirror.com</code>）尚未同步最新版本，可临时指定官方源：<code>npm install @jinyia-ui/ui --registry=https://registry.npmjs.org/</code></YAlert>

## 全量注册与按需引入

### 全量注册

```js
// main.js
import { createApp } from 'vue'
import JinyiaUI from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'
import App from './App.vue'

createApp(App).use(JinyiaUI).mount('#app')
```

### 按需引入

```vue
<script setup>
import { ref } from 'vue'
import { YButton, YInput, YSwitch } from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'

const name = ref('')
const alerts = ref(true)
</script>

<template>
  <YInput v-model="name" label="名称" clearable />
  <YSwitch v-model="alerts" label="接收通知" show-label />
  <YButton>保存</YButton>
</template>
```

## 消息提示

在根组件挂载一次 `<YToastHost />`，随后在任意位置调用 `pushToast()`（使用 VuePress 主题时已默认挂载 `<YToastHost />`）：

```js
import { pushToast } from '@jinyia-ui/ui'

pushToast({
  title: '已保存',
  message: '修改已生效。',
  tone: 'success',
})
```

## 主题与深色模式

在引入 `@jinyia-ui/ui/style.css` 后覆盖 CSS 变量即可调整配色和圆角：

```css
:root {
  --accent: #0052d9;
  --accent-hover: #366ef4;
  --button-primary: #0052d9;
  --button-primary-hover: #366ef4;
  --radius-md: 14px;
  --radius-lg: 20px;
}
```

深色模式可通过 `useAppearance()` 切换，或直接设置 `<html data-theme="night">`：

```js
import { useAppearance } from '@jinyia-ui/ui'

const { theme, toggleTheme } = useAppearance()
// theme.value 为 'paper'（浅色）或 'night'（深色）
```

## 使用脚手架生成文档站

使用 `@jinyia-ui/create-docs` 或主题内置 CLI `jinyia-docs` 生成完整文档工程：

```bash
# 创建新目录
npm create @jinyia-ui/docs my-docs
# 或使用 pnpm
pnpm create @jinyia-ui/docs my-docs

cd my-docs
npm install
npm run dev
```

已有目录内初始化：

```bash
npx -p @jinyia-ui/vuepress-theme-jinyia jinyia-docs init
```

如果使用了镜像源找不到新包，加上 `--registry=https://registry.npmjs.org/` 即可。

## 站点 Logo 与 Favicon

模板已内置两张图标文件：

- `docs/.vuepress/public/mark.png`（顶栏与首页 Logo）
- `docs/.vuepress/public/favicon.png`（浏览器标签页图标）

如需替换为自己的品牌图标，直接覆盖上述两个文件，或修改 `docs/.vuepress/config.js` 中的 `head` 与 `logo` 配置：

```js
import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { jinyiaTheme } from '@jinyia-ui/vuepress-theme-jinyia'

export default defineUserConfig({
  bundler: viteBundler(),
  title: 'My Docs',
  head: [
    ['link', { rel: 'icon', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
  ],
  theme: jinyiaTheme({
    brand: 'My Docs',
    logo: '/mark.png',
    repo: 'https://github.com/JINYIA-UI/ui',
    navbar: [
      { text: '指南', link: '/guide/' },
      { text: '组件', link: '/components/' },
      { text: '主题', link: '/theme/' },
    ],
  }),
})
```

首页 Hero Logo 通过 `docs/README.md` 的 frontmatter 控制：

```yaml
---
home: true
heroImage: /mark.png
heroAlt: My Docs
---
```

## 本地开发与构建发布

```bash
# 启动开发服务器（默认监听 0.0.0.0）
npm run dev

# 构建静态站点 -> docs/.vuepress/dist
npm run build
```

构建完成后，将 `docs/.vuepress/dist` 部署到 GitHub Pages、Cloudflare Pages、Vercel、Netlify 或任意 Nginx 静态服务器即可。

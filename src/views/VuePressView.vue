<script setup>
import { computed, ref } from 'vue'
import { YBadge, YButton, YCard, YImage, YTable, YTabs, YTag } from '@/components/ui'
import EditOnGithub from '@/components/EditOnGithub.vue'
import { useLocale } from '@/composables/useLocale'
import { pushToast } from '@/composables/useToast'
import { copyText } from '@/lib/clipboard'
import { highlightCode } from '@/lib/highlight'

const { t, locale } = useLocale()

const activeTab = ref('config')
const configTabs = computed(() => [
  { value: 'config', label: 'config.js' },
  { value: 'home', label: 'docs/README.md' },
  { value: 'waline', label: 'Waline' },
  { value: 'giscus', label: 'Giscus' },
  { value: 'frontmatter', label: 'Frontmatter' },
])

const quickScaffoldCode = `npm create @jinyia-ui/docs my-docs
# or inside an existing folder
npx -p @jinyia-ui/vuepress-theme-jinyia jinyia-docs init`

const manualInstallCode = `npm install vuepress@next @vuepress/bundler-vite@next vue @jinyia-ui/vuepress-theme-jinyia @jinyia-ui/ui`

const snippets = {
  config: `import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { jinyiaTheme } from '@jinyia-ui/vuepress-theme-jinyia'

export default defineUserConfig({
  bundler: viteBundler(),
  theme: jinyiaTheme({
    brand: 'JINYIA UI',
    logo: '/mark.png',
    repo: 'https://github.com/JINYIA-UI/ui',
    breadcrumb: true,
    pageInfo: true,
    copyCode: true,
    imagePreview: true,
    editLink: true,
  }),
})`,
  home: `---
home: true
heroImage: /mark.png
heroAlt: JINYIA UI
heroBadge: v0.6.2 · 64 Components
heroText: JINYIA UI
tagline: "Vue 3 UI components and VuePress 2 docs theme."
installCommand: npm install @jinyia-ui/ui
actions:
  - text: Get Started
    link: /guide/
  - text: Components
    link: /components/
    type: secondary
features:
  - title: CSS Variables
    details: Override tokens directly in CSS with dark mode.
---`,
  waline: `comment: {
  provider: 'waline',
  serverURL: 'https://your-waline-server.example.com',
  lang: 'zh-CN', // or 'en'
  dark: 'html[data-theme="night"]',
  pageview: true,
  reaction: true,
}`,
  giscus: `comment: {
  provider: 'giscus',
  repo: 'owner/repo',
  repoId: 'R_kgDO...',
  category: 'Announcements',
  categoryId: 'DIC_kwDO...',
  mapping: 'pathname',
  lang: 'zh-CN',
}`,
  frontmatter: `---
author: Alex Chen
date: 2026-12-26
category: Guide
tags:
  - VuePress 2
  - Release
breadcrumb: true
pageInfo: true
imagePreview: true
comment: true
editLink: true
---`,
}

const highlighted = computed(() => highlightCode(snippets[activeTab.value] || ''))

const optionCols = computed(() => [
  { key: 'name', label: t('Option', '配置项'), mono: true },
  { key: 'def', label: t('Default', '默认值'), mono: true },
  { key: 'desc', label: t('Description', '说明') },
])

const optionRows = computed(() => [
  { id: 1, name: 'breadcrumb', def: 'true', desc: t('Toggle top breadcrumb navigation.', '是否显示正文顶部面包屑。') },
  { id: 2, name: 'pageInfo', def: 'true', desc: t('Toggle author, date, word count, reading time, and tags.', '是否显示作者、日期、字数与阅读时间。') },
  { id: 3, name: 'copyCode', def: 'true', desc: t('Add Copy buttons to Markdown code blocks.', '是否为代码块添加复制按钮。') },
  { id: 4, name: 'imagePreview', def: 'true', desc: t('Enable original image lightbox for Markdown images.', '是否启用 Markdown 图片放大预览与下载。') },
  { id: 5, name: 'comment', def: 'false', desc: t('Configure Waline or Giscus comment service.', '配置 Waline 或 Giscus 评论服务对象。') },
  { id: 6, name: 'editLink', def: 'true', desc: t('Show "Edit this page on GitHub" footer link.', '是否显示底部前往 GitHub 编辑链接。') },
])

const scaffoldCmd = 'npm create @jinyia-ui/docs my-docs'

async function copyTextWithToast(text) {
  const ok = await copyText(text)
  pushToast({
    title: ok ? t('Copied', '已复制') : t('Copy failed', '复制失败'),
    tone: ok ? 'success' : 'warning',
    duration: 1800,
  })
}

const editUrl = computed(() =>
  locale.value === 'zh'
    ? 'https://github.com/JINYIA-UI/ui/edit/ui/packages/vuepress-theme/template/docs/zh/vuepress/README.md'
    : 'https://github.com/JINYIA-UI/ui/edit/ui/packages/vuepress-theme/template/docs/vuepress/README.md',
)
</script>

<template>
  <div class="container vp-page">
    <header class="vp-head">
      <div class="vp-head__meta">
        <YBadge tone="info" size="sm">@jinyia-ui/vuepress-theme-jinyia</YBadge>
        <YTag tone="success" size="sm">v0.1.3</YTag>
        <YTag tone="neutral" size="sm">{{ t('Docs Theme', '文档主题') }}</YTag>
        <YTag tone="neutral" size="sm">{{ t('Admin Dashboard', '管理员后台') }}</YTag>
      </div>
      <h1>{{ t('VuePress 2 Docs Theme & Admin UI', 'VuePress 2 文档主题与后台页面') }}</h1>
      <p>
        {{
          t(
            'Designed as a VuePress 2 Documentation Theme out of the box, and also ready for Admin Dashboard / management pages when paired with YAdminLayout and the 64 built-in components (including Waline / Giscus comments for docs).',
            '定位为即开即用的 VuePress 2 文档主题，同时也可配合 YAdminLayout 与内置 64 个组件直接用于管理员后台管理页面（文档模式支持接入 Waline / Giscus 评论）。',
          )
        }}
      </p>
      <p class="vp-repo-note">
        {{
          t(
            'Open source in JINYIA-UI/ui: @jinyia-ui/ui source and docs live on the ui branch, and @jinyia-ui/vuepress-theme-jinyia is maintained on the vuepress branch.',
            '开源于 JINYIA-UI/ui 仓库：@jinyia-ui/ui 源码与文档位于 ui 分支，@jinyia-ui/vuepress-theme-jinyia 主题维护在 vuepress 分支。',
          )
        }}
      </p>
      <div class="vp-install">
        <code>{{ scaffoldCmd }}</code>
        <YButton size="sm" variant="outline" @click="copyTextWithToast(scaffoldCmd)">
          {{ t('Copy', '复制') }}
        </YButton>
      </div>
    </header>

    <section class="vp-section">
      <h2>{{ t('Previews', '场景展示') }}</h2>
      <div class="vp-preview-grid">
        <YCard :title="t('Documentation Theme', '文档主题')" padding="md">
          <div class="vp-preview-frame">
            <YImage src="/preview-docs.png" :alt="t('VuePress 2 documentation theme preview', 'VuePress 2 文档主题预览')" width="100%" height="auto" fit="cover" previewable />
          </div>
        </YCard>
        <YCard :title="t('Admin Dashboard', '管理员后台管理页面')" padding="md">
          <div class="vp-preview-frame">
            <YImage src="/preview-admin.png" :alt="t('Admin dashboard management page preview', '管理员后台管理页面预览')" width="100%" height="auto" fit="cover" previewable />
          </div>
        </YCard>
      </div>
    </section>

    <section class="vp-section">
      <h2>{{ t('Installation & Scaffold', '安装与初始化') }}</h2>
      <p class="vp-note">
        {{
          t(
            'Use @jinyia-ui/create-docs (or npx -p @jinyia-ui/vuepress-theme-jinyia jinyia-docs init) to generate a complete docs site with mark.png / favicon.png, dev/build scripts, and docs for all 64 components (supports --lang en|zh|both, --comment waline|giscus, --minimal, --install, and jinyia-docs add <page>).',
            '运行 @jinyia-ui/create-docs（或 npx -p @jinyia-ui/vuepress-theme-jinyia jinyia-docs init）生成完整文档站，包含 mark.png / favicon.png、dev/build 脚本与 64 个组件文档（支持 --lang en|zh|both、--comment waline|giscus、--minimal、--install 与 jinyia-docs add <page>）。',
          )
        }}
      </p>
      <div class="vp-code">
        <div class="vp-code__head">
          <span>{{ t('Quick Scaffold', '快速生成') }}</span>
          <YButton size="sm" variant="outline" @click="copyTextWithToast(quickScaffoldCode)">
            {{ t('Copy', '复制') }}
          </YButton>
        </div>
        <pre><code v-html="highlightCode(quickScaffoldCode)"></code></pre>
      </div>
      <div class="vp-code">
        <div class="vp-code__head">
          <span>{{ t('Manual Install', '手动安装') }}</span>
          <YButton size="sm" variant="outline" @click="copyTextWithToast(manualInstallCode)">
            {{ t('Copy', '复制') }}
          </YButton>
        </div>
        <pre><code v-html="highlightCode(manualInstallCode)"></code></pre>
      </div>
    </section>

    <section class="vp-section">
      <div class="vp-sec-head">
        <h2>{{ t('Configuration & Comments', '配置与评论接入') }}</h2>
        <YButton size="sm" variant="outline" @click="copyTextWithToast(snippets[activeTab])">
          {{ t('Copy snippet', '复制代码') }}
        </YButton>
      </div>
      <YTabs v-model="activeTab" :items="configTabs" :label="t('Config tabs', '配置切换')" />
      <div class="vp-code">
        <pre><code v-html="highlighted"></code></pre>
      </div>
    </section>

    <section class="vp-section">
      <h2>{{ t('Theme Options', '主题选项') }}</h2>
      <YTable :columns="optionCols" :rows="optionRows" striped />
    </section>

    <EditOnGithub :href="editUrl" />
  </div>
</template>

<style scoped>
.vp-page {
  display: flex;
  flex-direction: column;
  gap: 36px;
  padding-top: 36px;
  padding-bottom: 48px;
}

.vp-head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--border);
}

.vp-head__meta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.vp-head h1 {
  margin: 0;
  color: var(--text);
  font-size: clamp(1.9rem, 3.2vw, 2.5rem);
  font-weight: 800;
  letter-spacing: -0.03em;
}

.vp-head p {
  margin: 0;
  max-width: 64ch;
  color: var(--text-2);
  font-size: 15px;
  line-height: 1.7;
}

.vp-head .vp-repo-note {
  color: var(--text-3);
  font-size: 13px;
}

.vp-install {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
  padding: 6px 8px 6px 14px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 12px;
}

.vp-install code {
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 600;
}

.vp-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.vp-section h2 {
  margin: 0;
  color: var(--text);
  font-size: 1.3rem;
  font-weight: 760;
}

.vp-sec-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.vp-preview-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.vp-preview-frame {
  overflow: hidden;
  border-radius: var(--radius-md);
}

.vp-note {
  margin: 0;
  max-width: 72ch;
  color: var(--text-2);
  font-size: 14px;
  line-height: 1.7;
}

.vp-code {
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}

.vp-code__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 9px 14px;
  color: var(--text-3);
  background: var(--surface-2);
  border-bottom: 1px solid var(--border);
  font-size: 12px;
  font-weight: 600;
}

.vp-code pre {
  margin: 0;
  padding: 18px 20px;
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.7;
}

@media (max-width: 960px) {
  .vp-preview-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>

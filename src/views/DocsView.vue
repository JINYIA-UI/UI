<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { YBadge, YButton, YTabs } from '@/components/ui'
import EditOnGithub from '@/components/EditOnGithub.vue'
import { useAppearance } from '@/composables/useAppearance'
import { useLocale } from '@/composables/useLocale'
import { pushToast } from '@/composables/useToast'
import { copyText } from '@/lib/clipboard'
import { highlightCode } from '@/lib/highlight'

const { theme, toggleTheme } = useAppearance()
const { locale, t } = useLocale()
const editUrl = computed(() =>
  locale.value === 'zh'
    ? 'https://github.com/JINYIA-UI/ui/edit/main/packages/vuepress-theme/template/docs/zh/guide/README.md'
    : 'https://github.com/JINYIA-UI/ui/edit/main/packages/vuepress-theme/template/docs/guide/README.md',
)

const pm = ref('npm')
const pmTabs = [
  { value: 'npm', label: 'npm' },
  { value: 'pnpm', label: 'pnpm' },
  { value: 'yarn', label: 'yarn' },
]

const installCmds = {
  npm: 'npm install @jinyia-ui/ui',
  pnpm: 'pnpm add @jinyia-ui/ui',
  yarn: 'yarn add @jinyia-ui/ui',
}

const usageMode = ref('global')
const usageTabs = computed(() => [
  { value: 'global', label: t('Global plugin', '全量注册') },
  { value: 'demand', label: t('On demand', '按需引入') },
])

const usageCodes = {
  global: `// main.js
import { createApp } from 'vue'
import JinyiaUI from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'
import App from './App.vue'

createApp(App).use(JinyiaUI).mount('#app')`,
  demand: `<script setup>
import { ref } from 'vue'
import { YButton, YInput, YSwitch } from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'

const name = ref('')
const alerts = ref(true)
<\/script>

<template>
  <YInput v-model="name" label="Name" clearable />
  <YSwitch v-model="alerts" label="Alerts" show-label />
  <YButton>Save</YButton>
</template>`,
}

const toastCode = `// App.vue
<template>
  <RouterView />
  <YToastHost />
</template>

// Anywhere in your app
import { pushToast } from '@jinyia-ui/ui'

pushToast({
  title: 'Saved',
  message: 'Your changes are live.',
  tone: 'success',
})`

const themeCssCode = `/* main.css — import after @jinyia-ui/ui/style.css */
:root {
  --accent: #0052d9;
  --accent-hover: #366ef4;
  --button-primary: #0052d9;
  --button-primary-hover: #366ef4;
  --radius-md: 14px;
  --radius-lg: 20px;
}`

const themeJsCode = `import { useAppearance } from '@jinyia-ui/ui'

const { theme, toggleTheme } = useAppearance()
// theme.value is 'paper' (light) or 'night' (dark)`

const vpInstallCmd = `npm create @jinyia-ui/docs my-docs
# or inside an existing folder
npx -p @jinyia-ui/vuepress-theme-jinyia jinyia-docs init`
const vpConfigCode = `// docs/.vuepress/config.js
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
        { text: 'Guide', children: [{ text: 'Start', link: '/guide/' }] },
      ],
    },
    footer: 'MIT Licensed',
  }),
})`
const vpHomeCode = `---
home: true
heroImage: /mark.png
heroAlt: JINYIA UI
heroBadge: v0.6.2 · 54 Components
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
  - title: CSS Variables
    details: Override tokens directly in CSS with dark mode.
---`

const DOC_SECTIONS = ['doc-install', 'doc-usage', 'doc-toast', 'doc-theme', 'doc-vuepress']
const activeSection = ref('doc-install')
let spyRaf = 0

function updateActiveSection() {
  spyRaf = 0
  if (typeof window === 'undefined') return
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
    activeSection.value = DOC_SECTIONS[DOC_SECTIONS.length - 1]
    return
  }
  let current = DOC_SECTIONS[0]
  for (const id of DOC_SECTIONS) {
    const el = document.getElementById(id)
    if (el && el.getBoundingClientRect().top <= 128) {
      current = id
    }
  }
  activeSection.value = current
}

function onScrollSpy() {
  if (spyRaf) return
  spyRaf = window.requestAnimationFrame(updateActiveSection)
}

onMounted(() => {
  updateActiveSection()
  window.addEventListener('scroll', onScrollSpy, { passive: true })
  window.addEventListener('resize', onScrollSpy, { passive: true })
})

onBeforeUnmount(() => {
  if (spyRaf) window.cancelAnimationFrame(spyRaf)
  window.removeEventListener('scroll', onScrollSpy)
  window.removeEventListener('resize', onScrollSpy)
})

async function copySnippet(code, label = t('Copied', '已复制')) {
  const ok = await copyText(code)
  pushToast({
    title: ok ? label : t('Copy failed', '复制失败'),
    tone: ok ? 'success' : 'warning',
    duration: 2000,
  })
}

function sendSampleToast(tone) {
  const labels = {
    info: t('Info notice', '信息提醒'),
    success: t('Changes saved', '已保存修改'),
    warning: t('Check your input', '请检查输入'),
  }
  pushToast({
    title: labels[tone],
    message: t('Hover to pause.', '悬停时暂停关闭'),
    tone,
  })
}

function scrollTo(id) {
  activeSection.value = id
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <div class="container guide-layout">
    <!-- Left navigation -->
    <aside class="guide-sidebar" :aria-label="t('Documentation navigation', '文档导航')">
      <div class="guide-group">
        <p class="guide-group__title">{{ t('Getting Started', '快速上手') }}</p>
        <button type="button" class="guide-link" :class="{ 'is-active': activeSection === 'doc-install' }" @click="scrollTo('doc-install')">
          {{ t('Installation', '安装') }}
        </button>
        <button type="button" class="guide-link" :class="{ 'is-active': activeSection === 'doc-usage' }" @click="scrollTo('doc-usage')">
          {{ t('Quick Start', '基础用法') }}
        </button>
        <button type="button" class="guide-link" :class="{ 'is-active': activeSection === 'doc-toast' }" @click="scrollTo('doc-toast')">
          {{ t('Notifications', '消息提示') }}
        </button>
        <button type="button" class="guide-link" :class="{ 'is-active': activeSection === 'doc-theme' }" @click="scrollTo('doc-theme')">
          {{ t('Theming & Dark Mode', '主题与深色模式') }}
        </button>
        <button type="button" class="guide-link" :class="{ 'is-active': activeSection === 'doc-vuepress' }" @click="scrollTo('doc-vuepress')">
          {{ t('VuePress Theme', 'VuePress 主题') }}
        </button>
      </div>

      <div class="guide-group">
        <p class="guide-group__title">{{ t('Explore', '继续浏览') }}</p>
        <RouterLink to="/components/button" class="guide-link">
          {{ t('Components (54)', '全部组件 (54)') }}
        </RouterLink>
        <RouterLink to="/theme" class="guide-link">
          {{ t('Theme Tokens', '颜色与圆角') }}
        </RouterLink>
      </div>
    </aside>

    <!-- Main guide content -->
    <article class="guide-content">
      <header class="guide-header">
        <YBadge tone="info" size="sm">{{ t('Guide', '指南') }}</YBadge>
        <h1 class="guide-title">{{ t('Getting Started', '开始使用') }}</h1>
        <p class="guide-lead">
          {{
            t(
              'Install @jinyia-ui/ui, register globally or import individually, and override CSS variables as needed.',
              '安装 @jinyia-ui/ui，支持全局注册或按需导入。',
            )
          }}
        </p>
      </header>

      <!-- Installation -->
      <section id="doc-install" class="guide-section">
        <div class="step-head">
          <span class="step-num">01</span>
          <h2>{{ t('Installation', '安装') }}</h2>
        </div>

        <div class="card doc-card">
          <div class="doc-card__bar">
            <YTabs v-model="pm" :items="pmTabs" :label="t('Package manager', '包管理器')" />
            <YButton variant="outline" size="sm" @click="copySnippet(installCmds[pm])">
              {{ t('Copy', '复制') }}
            </YButton>
          </div>
          <div class="code-box doc-code">
            <pre><code v-html="highlightCode(installCmds[pm])"></code></pre>
          </div>
        </div>
      </section>

      <!-- Quick Start -->
      <section id="doc-usage" class="guide-section">
        <div class="step-head">
          <span class="step-num">02</span>
          <h2>{{ t('Quick Start', '基础用法') }}</h2>
        </div>

        <div class="card doc-card">
          <div class="doc-card__bar">
            <YTabs v-model="usageMode" :items="usageTabs" :label="t('Import mode', '引入方式')" />
            <YButton variant="outline" size="sm" @click="copySnippet(usageCodes[usageMode])">
              {{ t('Copy', '复制') }}
            </YButton>
          </div>
          <div class="code-box doc-code">
            <pre><code v-html="highlightCode(usageCodes[usageMode])"></code></pre>
          </div>
        </div>
      </section>

      <!-- Notifications -->
      <section id="doc-toast" class="guide-section">
        <div class="step-head">
          <span class="step-num">03</span>
          <h2>{{ t('Toast Notifications', '消息提示') }}</h2>
        </div>

        <p class="guide-p">
          {{
            t(
              'Place <YToastHost /> once in your root component, then call pushToast() anywhere.',
              '在根组件放置 <YToastHost />，调用 pushToast() 弹出通知。',
            )
          }}
        </p>

        <div class="card doc-card">
          <div class="doc-card__bar">
            <div class="try-row">
              <YButton size="sm" @click="sendSampleToast('success')">{{ t('Success toast', '成功提示') }}</YButton>
              <YButton variant="outline" size="sm" @click="sendSampleToast('info')">{{ t('Info toast', '信息提示') }}</YButton>
              <YButton variant="outline" size="sm" @click="sendSampleToast('warning')">{{ t('Warning toast', '警告提示') }}</YButton>
            </div>
            <YButton variant="outline" size="sm" @click="copySnippet(toastCode)">
              {{ t('Copy', '复制') }}
            </YButton>
          </div>
          <div class="code-box doc-code">
            <pre><code v-html="highlightCode(toastCode)"></code></pre>
          </div>
        </div>
      </section>

      <!-- Theming -->
      <section id="doc-theme" class="guide-section">
        <div class="step-head">
          <span class="step-num">04</span>
          <h2>{{ t('Theming & Dark Mode', '主题与深色模式') }}</h2>
        </div>

        <div class="card doc-card">
          <div class="doc-card__bar">
            <span class="doc-card__label">CSS Variables</span>
            <YButton variant="outline" size="sm" @click="copySnippet(themeCssCode)">
              {{ t('Copy', '复制') }}
            </YButton>
          </div>
          <div class="code-box doc-code">
            <pre><code v-html="highlightCode(themeCssCode)"></code></pre>
          </div>
        </div>

        <div class="card doc-card">
          <div class="doc-card__bar">
            <span class="doc-card__label">Dark Mode API</span>
            <div class="try-row">
              <YButton variant="paper" size="sm" @click="toggleTheme">
                {{ theme === 'paper' ? t('Switch to dark', '切换深色') : t('Switch to light', '切换浅色') }}
              </YButton>
              <YButton variant="outline" size="sm" @click="copySnippet(themeJsCode)">
                {{ t('Copy', '复制') }}
              </YButton>
            </div>
          </div>
          <div class="code-box doc-code">
            <pre><code v-html="highlightCode(themeJsCode)"></code></pre>
          </div>
        </div>
      </section>

      <!-- VuePress Theme -->
      <section id="doc-vuepress" class="guide-section">
        <div class="step-head">
          <span class="step-num">05</span>
          <h2>{{ t('VuePress Theme', 'VuePress 主题') }}</h2>
        </div>

        <p class="guide-p">
          {{
            t(
              'Use @jinyia-ui/create-docs (or npx -p @jinyia-ui/vuepress-theme-jinyia jinyia-docs init) to scaffold the JINYIA UI docs site — including mark.png / favicon.png, package.json dev/build scripts, and docs for all 54 components (or pass --minimal).',
              '运行 @jinyia-ui/create-docs（或 npx -p @jinyia-ui/vuepress-theme-jinyia jinyia-docs init）生成文档站，包含 mark.png / favicon.png、dev/build 脚本与 54 个组件文档；加 --minimal 生成精简版。',
            )
          }}
        </p>

        <div class="card doc-card">
          <div class="doc-card__bar">
            <span class="doc-card__label">Quick Scaffold</span>
            <YButton variant="outline" size="sm" @click="copySnippet(vpInstallCmd)">
              {{ t('Copy', '复制') }}
            </YButton>
          </div>
          <div class="code-box doc-code">
            <pre><code v-html="highlightCode(vpInstallCmd)"></code></pre>
          </div>
        </div>

        <div class="card doc-card">
          <div class="doc-card__bar">
            <span class="doc-card__label">.vuepress/config.js</span>
            <YButton variant="outline" size="sm" @click="copySnippet(vpConfigCode)">
              {{ t('Copy', '复制') }}
            </YButton>
          </div>
          <div class="code-box doc-code">
            <pre><code v-html="highlightCode(vpConfigCode)"></code></pre>
          </div>
        </div>

        <div class="card doc-card">
          <div class="doc-card__bar">
            <span class="doc-card__label">docs/README.md</span>
            <YButton variant="outline" size="sm" @click="copySnippet(vpHomeCode)">
              {{ t('Copy', '复制') }}
            </YButton>
          </div>
          <div class="code-box doc-code">
            <pre><code v-html="highlightCode(vpHomeCode)"></code></pre>
          </div>
        </div>
      </section>

      <div class="guide-next">
        <RouterLink to="/components/button" class="card guide-next__card">
          <span>{{ t('Next step', '下一步') }}</span>
          <strong>{{ t('Browse all 54 components →', '浏览全部 54 个组件 →') }}</strong>
        </RouterLink>
      </div>

      <EditOnGithub :href="editUrl" />
    </article>

    <!-- Right sticky TOC -->
    <aside class="guide-toc" :aria-label="t('On this page', '本页目录')">
      <p class="guide-toc__title">{{ t('On this page', '本页目录') }}</p>
      <ul class="guide-toc__list">
        <li><button type="button" :class="{ 'is-active': activeSection === 'doc-install' }" @click="scrollTo('doc-install')">{{ t('Installation', '安装') }}</button></li>
        <li><button type="button" :class="{ 'is-active': activeSection === 'doc-usage' }" @click="scrollTo('doc-usage')">{{ t('Quick Start', '基础用法') }}</button></li>
        <li><button type="button" :class="{ 'is-active': activeSection === 'doc-toast' }" @click="scrollTo('doc-toast')">{{ t('Notifications', '消息提示') }}</button></li>
        <li><button type="button" :class="{ 'is-active': activeSection === 'doc-theme' }" @click="scrollTo('doc-theme')">{{ t('Theming', '主题') }}</button></li>
        <li><button type="button" :class="{ 'is-active': activeSection === 'doc-vuepress' }" @click="scrollTo('doc-vuepress')">{{ t('VuePress Theme', 'VuePress 主题') }}</button></li>
      </ul>
    </aside>
  </div>
</template>

<style scoped>
.guide-layout {
  display: grid;
  grid-template-columns: 224px minmax(0, 1fr) 180px;
  gap: 32px;
  padding-top: 28px;
  padding-bottom: 32px;
  align-items: start;
}

.guide-sidebar {
  position: sticky;
  top: calc(var(--header-h) + 24px);
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-right: 16px;
  border-right: 1px solid var(--border);
}

.guide-group {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.guide-group__title {
  padding: 0 10px 4px;
  color: var(--text-3);
  font-size: 11.5px;
  font-weight: 700;
}

.guide-link {
  position: relative;
  display: block;
  width: 100%;
  padding: 8px 10px 8px 12px;
  color: var(--text-2);
  background: transparent;
  border: 0;
  border-radius: 9px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 550;
  text-align: left;
  transition: color 140ms var(--ease-out), background-color 140ms var(--ease-out);
}

.guide-link:hover {
  color: var(--text);
  background: var(--surface-2);
}

.guide-link.is-active {
  color: var(--accent);
  background: var(--accent-soft);
  font-weight: 680;
}

.guide-link.is-active::before {
  content: '';
  position: absolute;
  top: 7px;
  bottom: 7px;
  left: 0;
  width: 2.5px;
  background: var(--accent);
  border-radius: 2px;
}

.guide-content {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 34px;
}

.guide-header {
  padding-bottom: 22px;
  border-bottom: 1px solid var(--border);
}

.guide-title {
  margin-top: 10px;
  color: var(--text);
  font-size: clamp(1.75rem, 2.8vw, 2.2rem);
  font-weight: 800;
  letter-spacing: -0.025em;
}

.guide-lead {
  max-width: 62ch;
  margin-top: 10px;
  color: var(--text-2);
  font-size: 15px;
  line-height: 1.65;
}

.guide-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
  scroll-margin-top: calc(var(--header-h) + 20px);
}

.step-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.step-num {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 10px;
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 760;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.02em;
  line-height: 1;
}

.step-num::after {
  content: '';
  display: block;
  width: 1px;
  height: 14px;
  background: var(--border-strong);
}

.step-head h2 {
  color: var(--text);
  font-size: 19px;
  font-weight: 760;
}

.guide-p {
  color: var(--text-2);
  font-size: 14px;
  line-height: 1.65;
}

.doc-card {
  overflow: hidden;
  padding: 0;
}

.doc-card__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  padding: 10px 14px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

.doc-card__label {
  color: var(--text-2);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 650;
}

.try-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.doc-code {
  padding: 16px 18px;
  border: 0;
  border-radius: 0;
  background: var(--surface-2);
}

.doc-code pre {
  padding-right: 0;
}

.guide-next__card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 18px 22px;
}

.guide-next__card:hover {
  border-color: var(--accent);
}

.guide-next__card span {
  color: var(--text-3);
  font-size: 12px;
}

.guide-next__card strong {
  color: var(--accent);
  font-size: 15px;
  font-weight: 700;
}

.guide-toc {
  position: sticky;
  top: calc(var(--header-h) + 24px);
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-left: 16px;
  border-left: 1px solid var(--border);
}

.guide-toc__title {
  color: var(--text);
  font-size: 12px;
  font-weight: 720;
}

.guide-toc__list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.guide-toc__list button {
  position: relative;
  width: 100%;
  padding: 4px 0 4px 12px;
  color: var(--text-3);
  background: transparent;
  border: 0;
  cursor: pointer;
  font-size: 12.5px;
  text-align: left;
  transition: color 140ms var(--ease-out);
}

.guide-toc__list button:hover,
.guide-toc__list button.is-active {
  color: var(--accent);
}

.guide-toc__list button.is-active {
  font-weight: 680;
}

.guide-toc__list button.is-active::before {
  content: '';
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: -17px;
  width: 2px;
  background: var(--accent);
  border-radius: 2px;
}

@media (max-width: 1180px) {
  .guide-layout {
    grid-template-columns: 200px minmax(0, 1fr);
  }

  .guide-toc {
    display: none;
  }
}

@media (max-width: 820px) {
  .guide-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }

  .guide-sidebar {
    position: static;
    padding: 14px;
    border-right: 0;
    border: 1px solid var(--border);
    border-radius: 16px;
    background: var(--surface);
  }
}
</style>

<script setup>
import { computed, onBeforeUnmount, reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import {
  YAccordion,
  YAvatar,
  YBadge,
  YButton,
  YCheckbox,
  YDialog,
  YInput,
  YInputNumber,
  YProgress,
  YRadioGroup,
  YScrollbar,
  YSelect,
  YSwitch,
  YTabs,
  YTag,
  YTextarea,
} from '@/components/ui'
import { allComponents, componentGroups } from '@/data/components'
import { useAppearance } from '@/composables/useAppearance'
import { useLocale } from '@/composables/useLocale'
import { pushToast } from '@/composables/useToast'
import { copyText } from '@/lib/clipboard'
import { highlightCode } from '@/lib/highlight'

const router = useRouter()
const { theme, toggleTheme } = useAppearance()
const { locale, toggleLocale, t } = useLocale()

/* Hero right-side code preview */
const activeFile = ref('main.js')
const files = ['main.js', 'tokens.css', 'App.vue']

const fileCode = {
  'main.js': `import { createApp } from 'vue'
import JinyiaUI from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'
import App from './App.vue'

createApp(App).use(JinyiaUI).mount('#app')`,
  'tokens.css': `:root {
  --bg: #ffffff;
  --surface: #ffffff;
  --accent: #0052d9;
  --radius-md: 14px;
  --radius-lg: 20px;
}`,
  'App.vue': `<script setup>
import { ref } from 'vue'
const enabled = ref(true)
<\/script>

<template>
  <YSwitch v-model="enabled" label="Alerts" show-label />
  <YButton>Save changes</YButton>
</template>`,
}

const highlightedCode = computed(() => highlightCode(fileCode[activeFile.value] || ''))

const installCmd = 'npm install @jinyia-ui/ui'

async function copyInstallCmd() {
  const ok = await copyText(installCmd)
  pushToast({
    title: ok ? t('Copied', '已复制') : t('Copy failed', '复制失败'),
    message: ok ? installCmd : '',
    tone: ok ? 'success' : 'warning',
    duration: 2000,
  })
}

async function copyCurrentFile() {
  const ok = await copyText(fileCode[activeFile.value])
  pushToast({
    title: ok ? t('Copied', '已复制') : t('Copy failed', '复制失败'),
    message: ok ? activeFile.value : '',
    tone: ok ? 'success' : 'warning',
    duration: 2000,
  })
}

/* Showcase tabs */
const showcaseTab = ref('overview')
const showcaseTabs = computed(() => [
  { value: 'overview', label: t('Overview', '常用组合') },
  { value: 'blocks', label: t('Blocks', '页面区块') },
  { value: 'components', label: t('Components', '全部组件') },
])

/* Overview 4-column state */
const email = ref('')
const searchText = ref('')
const emailAlerts = ref(true)

const amount = ref(1200)
const account = ref('checking')
const accountOptions = computed(() => [
  { value: 'checking', label: t('Main Checking · 8402', '主账户 · 8402') },
  { value: 'savings', label: t('Savings · 3190', '储蓄账户 · 3190') },
  { value: 'team', label: t('Team Card · 5518', '团队卡 · 5518') },
])
const transferProgress = computed({
  get: () => Math.min(100, Math.round((amount.value / 2500) * 100)),
  set: (pct) => {
    const raw = Math.round((pct / 100) * 2500)
    amount.value = Math.min(2500, Math.max(100, Math.round(raw / 50) * 50))
  },
})

function formatMoney(val) {
  return `$${val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

const bugTitle = ref('')
const severity = ref('medium')
const severityOptions = computed(() => [
  { value: 'low', label: t('Low', '低') },
  { value: 'medium', label: t('Medium', '中') },
  { value: 'high', label: t('High', '高') },
])
const targetComp = ref('input')
const targetCompOptions = [
  { value: 'input', label: 'YInput' },
  { value: 'dialog', label: 'YDialog' },
  { value: 'select', label: 'YSelect' },
]
const attachLog = ref(true)

function submitBug() {
  pushToast({
    title: t('Issue logged', '已记录'),
    message: bugTitle.value.trim() || t('Issue saved to the queue.', '问题已记录。'),
    tone: 'success',
    duration: 2400,
  })
  bugTitle.value = ''
}

const planRange = ref('week')
const planRangeItems = computed(() => [
  { value: 'day', label: t('Daily', '日') },
  { value: 'week', label: t('Weekly', '周') },
  { value: 'month', label: t('Monthly', '月') },
])
const dialogOpen = ref(false)

/* Blocks 3-column state */
const auth = reactive({
  email: '',
  password: '',
  remember: true,
  loading: false,
})
let authTimer = null
function submitLogin() {
  if (auth.loading) return
  auth.loading = true
  authTimer = setTimeout(() => {
    auth.loading = false
    pushToast({
      title: t('Signed in', '已登录'),
      message: auth.email.trim() || 'demo@jinyia.ui',
      tone: 'success',
      duration: 2200,
    })
  }, 900)
}

const prefs = reactive({
  mentions: true,
  comments: true,
  weekly: false,
  security: true,
})

const usage = reactive({
  storage: 64,
  bandwidth: 42,
  requests: 78,
})
const blockAccordion = ref('q1')
const blockAccordionItems = computed(() => [
  { value: 'q1', title: t('CSS variable themes', 'CSS 变量主题'), content: t('Override --accent in global CSS.', '在全局 CSS 中覆盖 --accent。') },
  { value: 'q2', title: t('Dark mode support', '深色模式支持'), content: t('Set data-theme="night" on html.', '给 html 设置 data-theme="night"。') },
])
const blockPlan = ref('pro')
const blockPlanOptions = computed(() => [
  { value: 'free', label: t('Free', '免费版') },
  { value: 'pro', label: t('Pro', '专业版') },
])
const blockNote = ref('')
function addQuota() {
  usage.storage = Math.max(12, usage.storage - 18)
  usage.bandwidth = Math.max(10, usage.bandwidth - 14)
  usage.requests = Math.max(18, usage.requests - 20)
  pushToast({
    title: t('Quota expanded', '已扩容'),
    tone: 'success',
    duration: 2000,
  })
}

/* Live blue accent switcher (Naive UI / PrimeVue style) */
const accents = [
  { id: 'tencent', name: 'Tencent Blue', hex: '#0052d9', hover: '#366ef4', ink: '#003cab', soft: '#f2f3ff', softHover: '#d9e1ff' },
  { id: 'royal', name: 'Royal', hex: '#2563eb', hover: '#1d4ed8', ink: '#1d4ed8', soft: '#eff6ff', softHover: '#dbeafe' },
  { id: 'ocean', name: 'Ocean', hex: '#0284c7', hover: '#0369a1', ink: '#0369a1', soft: '#e0f2fe', softHover: '#bae6fd' },
  { id: 'indigo', name: 'Indigo', hex: '#4f46e5', hover: '#4338ca', ink: '#4338ca', soft: '#eef2ff', softHover: '#e0e7ff' },
]
const activeAccent = ref('tencent')

function applyAccent(preset) {
  activeAccent.value = preset.id
  const root = document.documentElement.style
  if (preset.id === 'tencent') {
    root.removeProperty('--accent')
    root.removeProperty('--accent-hover')
    root.removeProperty('--accent-ink')
    root.removeProperty('--accent-soft')
    root.removeProperty('--accent-soft-hover')
    root.removeProperty('--button-primary')
    root.removeProperty('--button-primary-hover')
    root.removeProperty('--focus')
    return
  }
  root.setProperty('--accent', preset.hex)
  root.setProperty('--accent-hover', preset.hover)
  root.setProperty('--accent-ink', preset.ink)
  root.setProperty('--accent-soft', preset.soft)
  root.setProperty('--accent-soft-hover', preset.softHover)
  root.setProperty('--button-primary', preset.hex)
  root.setProperty('--button-primary-hover', preset.hover)
  root.setProperty('--focus', preset.hex)
}

onBeforeUnmount(() => {
  if (authTimer) clearTimeout(authTimer)
})

function scrollToShowcase() {
  const el = document.getElementById('home-showcase')
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <div class="home">
    <YScrollbar mode="page" />

    <!-- Hero: trimmed, direct, Nuxt UI split layout -->
    <section class="hero">
      <div class="container hero__grid">
        <div class="hero__left">
          <div class="hero__meta">
            <img src="/mark.png" alt="JINYIA UI" class="hero__logo" width="24" height="24" />
            <span class="hero__version">{{ t('v0.6.2 · 45 components · VuePress Theme', 'v0.6.2 · 45 个组件 · VuePress 主题') }}</span>
          </div>

          <h1 class="hero__title">
            Vue 3<br />
            <span>{{ t('UI Components', '组件库') }}</span>
          </h1>

          <div class="hero__actions">
            <YButton size="lg" @click="router.push('/components/button')">
              {{ t('Get started', '开始使用') }}
            </YButton>
            <YButton variant="outline" size="lg" class="hero__secondary" @click="router.push('/theme')">
              {{ t('Explore theme', '查看配色') }}
            </YButton>
          </div>

          <button type="button" class="hero__cmd" @click="copyInstallCmd">
            <code>{{ installCmd }}</code>
            <span>{{ t('Copy', '复制') }}</span>
          </button>
        </div>

        <div class="hero__right">
          <div class="editor-shell">
            <div class="editor-head">
              <div class="editor-tabs" role="tablist">
                <button
                  v-for="name in files"
                  :key="name"
                  type="button"
                  role="tab"
                  class="editor-tab"
                  :class="{ 'is-active': activeFile === name }"
                  :aria-selected="activeFile === name"
                  @click="activeFile = name"
                >
                  {{ name }}
                </button>
              </div>
              <button type="button" class="editor-copy" @click="copyCurrentFile">
                {{ t('Copy', '复制') }}
              </button>
            </div>

            <div class="editor-body">
              <pre><code v-html="highlightedCode"></code></pre>
            </div>

            <div class="editor-bar">
              <button type="button" class="editor-chip is-active" @click="router.push('/components/button')">
                YButton
              </button>
              <button type="button" class="editor-chip" @click="router.push('/components/tabs')">
                YTabs
              </button>
              <button type="button" class="editor-chip" @click="router.push('/components/switch')">
                YSwitch
              </button>
              <button type="button" class="editor-chip" @click="router.push('/components/dialog')">
                YDialog
              </button>
              <span class="editor-spacer"></span>
              <button type="button" class="editor-chip" @click="toggleLocale">
                {{ locale === 'en' ? '中文' : 'EN' }}
              </button>
              <button type="button" class="editor-chip" @click="toggleTheme">
                {{ theme === 'paper' ? t('Dark', '深色') : t('Light', '浅色') }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <button type="button" class="hero__scroll-cue" @click="scrollToShowcase">
        <span>{{ t('Scroll to preview', '向下滚动查看预览') }}</span>
        <span aria-hidden="true">↓</span>
      </button>
    </section>

    <!-- Interactive multi-view showcase (Nuxt UI + shadcn-vue + PrimeVue inspired) -->
    <section id="home-showcase" class="container showcase">
      <div class="showcase__top">
        <YTabs v-model="showcaseTab" :items="showcaseTabs" :label="t('Showcase view', '展示切换')" />
        <span class="showcase__note">{{ t('Interactive examples', '组件示例') }}</span>
      </div>

      <!-- Tab 1: Overview 4-column -->
      <div v-if="showcaseTab === 'overview'" class="showcase-panel">
        <div class="showcase-col">
          <YInput
            v-model="email"
            :label="t('Your email', '邮箱')"
            placeholder="you@example.com"
            required
            :hint="t('Account notifications only.', '用于接收账户通知')"
          />
          <YInput
            v-model="searchText"
            :label="t('Search', '搜索')"
            :placeholder="t('Search components...', '搜索组件...')"
            clearable
          >
            <template #suffix>
              <span class="kbd">⌘K</span>
            </template>
          </YInput>
          <div class="switch-line">
            <span>{{ t('Email alerts', '邮件提醒') }}</span>
            <YSwitch v-model="emailAlerts" :label="t('Email alerts', '邮件提醒')" />
          </div>
        </div>

        <div class="showcase-col">
          <div class="col-head">
            <h3>{{ t('Transfer funds', '资金划转') }}</h3>
            <p>{{ t('Internal account transfer.', '账户间转账') }}</p>
          </div>

          <YInputNumber
            v-model="amount"
            :label="t('Amount', '金额')"
            prefix="$"
            :min="100"
            :max="2500"
            :step="100"
            :precision="2"
          />

          <YSelect v-model="account" :label="t('From', '转出账户')" :options="accountOptions" />
          <YProgress v-model:value="transferProgress" :label="t('Daily limit', '今日额度')" />
          <YButton
            variant="outline"
            block
            class="col-bottom-btn"
            @click="pushToast({ title: t('Transfer queued', '已提交划转'), message: formatMoney(amount), tone: 'info', duration: 2200 })"
          >
            {{ t('Continue', '继续') }}
          </YButton>
        </div>

        <div class="showcase-col">
          <div class="col-head">
            <h3>{{ t('Report an issue', '提交问题') }}</h3>
            <p>{{ t('Submit a bug report.', '反馈使用中遇到的问题') }}</p>
          </div>

          <YInput
            v-model="bugTitle"
            :label="t('Title', '标题')"
            :placeholder="t('Short summary of the bug', '简要描述问题')"
          />

          <div class="two-col">
            <YSelect v-model="severity" :label="t('Severity', '优先级')" size="sm" :options="severityOptions" />
            <YSelect v-model="targetComp" :label="t('Component', '组件')" size="sm" :options="targetCompOptions" />
          </div>

          <YCheckbox v-model="attachLog" :label="t('Include browser info', '附上浏览器信息')" />

          <YButton block class="col-bottom-btn" @click="submitBug">{{ t('Send report', '提交') }}</YButton>
        </div>

        <div class="showcase-col showcase-col--center">
          <YProgress variant="ring" :value="76" :sublabel="t('Ready', '已完成')" :size="96" />

          <div class="col-head col-head--center">
            <h3>{{ t('Sprint snapshot', '本周进度') }}</h3>
            <p>{{ t('Range switcher and modal.', '周期切换与弹窗') }}</p>
          </div>

          <YTabs v-model="planRange" :items="planRangeItems" :label="t('Range', '周期')" />

          <div class="badge-row">
            <YBadge tone="info">{{ t('Active', '进行中') }}</YBadge>
            <YBadge tone="success">{{ t('Shipped', '已发布') }}</YBadge>
          </div>

          <YButton variant="paper" block @click="dialogOpen = true">
            {{ t('Open dialog', '打开弹窗') }}
          </YButton>
        </div>
      </div>

      <!-- Tab 2: Blocks 3-column (shadcn-vue / PrimeVue style) -->
      <div v-else-if="showcaseTab === 'blocks'" class="blocks-grid">
        <div class="card block-card">
          <div class="col-head">
            <h3>{{ t('Sign in', '登录账户') }}</h3>
            <p>{{ t('Account login', '邮箱密码登录') }}</p>
          </div>
          <YInput v-model="auth.email" :label="t('Email', '邮箱')" placeholder="name@company.com" clearable />
          <YInput v-model="auth.password" type="password" :label="t('Password', '密码')" placeholder="••••••••" />
          <YCheckbox v-model="auth.remember" :label="t('Keep me signed in', '记住登录状态')" />
          <YButton block :loading="auth.loading" class="col-bottom-btn" @click="submitLogin">
            {{ auth.loading ? t('Signing in...', '登录中...') : t('Sign in', '登录') }}
          </YButton>
        </div>

        <div class="card block-card">
          <div class="col-head">
            <h3>{{ t('Notifications', '通知设置') }}</h3>
            <p>{{ t('Manage alerts', '管理通知项') }}</p>
          </div>
          <div class="pref-list">
            <div class="pref-row">
              <span>{{ t('Direct mentions', '提到我') }}</span>
              <YSwitch v-model="prefs.mentions" size="sm" :label="t('Direct mentions', '提到我')" />
            </div>
            <div class="pref-row">
              <span>{{ t('New comments', '新评论') }}</span>
              <YSwitch v-model="prefs.comments" size="sm" :label="t('New comments', '新评论')" />
            </div>
            <div class="pref-row">
              <span>{{ t('Weekly digest', '每周汇总') }}</span>
              <YSwitch v-model="prefs.weekly" size="sm" :label="t('Weekly digest', '每周汇总')" />
            </div>
            <div class="pref-row">
              <span>{{ t('Security alerts', '安全提醒') }}</span>
              <YSwitch v-model="prefs.security" size="sm" :label="t('Security alerts', '安全提醒')" />
            </div>
          </div>
          <YButton
            variant="outline"
            block
            class="col-bottom-btn"
            @click="pushToast({ title: t('Preferences saved', '已保存设置'), tone: 'success', duration: 2000 })"
          >
            {{ t('Save preferences', '保存') }}
          </YButton>
        </div>

        <div class="card block-card">
          <div class="block-head-row">
            <div class="avatar-row">
              <YAvatar name="Jinyia UI" size="md" />
              <div class="col-head">
                <h3>{{ t('Team workspace', '团队空间') }}</h3>
                <p>{{ t('Plan & feedback.', '版本与反馈。') }}</p>
              </div>
            </div>
            <YTag tone="info" size="sm">v0.6</YTag>
          </div>
          <YRadioGroup v-model="blockPlan" direction="horizontal" :options="blockPlanOptions" />
          <YAccordion v-model="blockAccordion" :items="blockAccordionItems" />
          <YTextarea v-model="blockNote" :placeholder="t('Add a note...', '填写备注...')" :rows="2" />
          <YButton variant="paper" block class="col-bottom-btn" @click="addQuota">
            {{ t('Add quota', '扩充额度') }}
          </YButton>
        </div>
      </div>

      <!-- Tab 3: All 28 quick grid -->
      <div v-else class="catalog-grid">
        <RouterLink
          v-for="item in allComponents"
          :key="item.slug"
          :to="`/components/${item.slug}`"
          class="card catalog-card"
        >
          <div class="catalog-card__head">
            <strong>{{ item.name }}</strong>
            <span>{{ locale === 'zh' ? item.title.zh : item.title.en }}</span>
          </div>
          <p>{{ locale === 'zh' ? item.summary.zh : item.summary.en }}</p>
        </RouterLink>
      </div>
    </section>

    <!-- Live blue accent strip (Naive UI / PrimeVue inspired) -->
    <section class="container accent-section">
      <div class="card accent-bar">
        <span class="accent-bar__label">{{ t('Accent color', '切换主题色') }}</span>
        <div class="accent-bar__swatches" role="group" :aria-label="t('Accent colors', '主色选项')">
          <button
            v-for="preset in accents"
            :key="preset.id"
            type="button"
            class="accent-pill"
            :class="{ 'is-active': activeAccent === preset.id }"
            @click="applyAccent(preset)"
          >
            <i :style="{ background: preset.hex }" aria-hidden="true"></i>
            <span>{{ preset.name }}</span>
          </button>
        </div>
        <div class="accent-bar__actions">
          <YButton variant="outline" size="sm" @click="toggleTheme">
            {{ theme === 'paper' ? t('Dark mode', '深色模式') : t('Light mode', '浅色模式') }}
          </YButton>
          <YButton v-if="activeAccent !== 'tencent'" variant="quiet" size="sm" @click="applyAccent(accents[0])">
            {{ t('Reset', '重置') }}
          </YButton>
        </div>
      </div>
    </section>

    <!-- Bottom grouped 36-component index -->
    <section class="container index-section">
      <div class="index-head">
        <h2>{{ t('Components', '全部组件') }}</h2>
        <RouterLink to="/components/button" class="index-more">{{ t('Open docs →', '进入文档 →') }}</RouterLink>
      </div>

      <div class="group-stack">
        <div v-for="group in componentGroups" :key="group.key" class="group-block">
          <div class="group-block__head">
            <h3>{{ locale === 'zh' ? group.title.zh : group.title.en }}</h3>
            <span>{{ group.items.length }}</span>
          </div>
          <div class="catalog-grid">
            <RouterLink
              v-for="item in group.items"
              :key="item.slug"
              :to="`/components/${item.slug}`"
              class="card catalog-card"
            >
              <div class="catalog-card__head">
                <strong>{{ item.name }}</strong>
                <span>{{ locale === 'zh' ? item.title.zh : item.title.en }}</span>
              </div>
              <p>{{ locale === 'zh' ? item.summary.zh : item.summary.en }}</p>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <YDialog v-model="dialogOpen" :title="t('Preview dialog', '弹窗预览')" size="sm">
      <p class="dialog-copy">
        {{
          t(
            'Press Esc or click the backdrop to close.',
            '按 Esc 或点击遮罩关闭。',
          )
        }}
      </p>
      <template #footer>
        <YButton variant="quiet" @click="dialogOpen = false">{{ t('Cancel', '取消') }}</YButton>
        <YButton @click="dialogOpen = false">{{ t('Got it', '知道了') }}</YButton>
      </template>
    </YDialog>
  </div>
</template>

<style scoped>
/* ---------- Hero ---------- */
.hero {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: calc(100vh - var(--header-h, 64px));
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

.hero__scroll-cue {
  position: absolute;
  left: 50%;
  bottom: 22px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  color: var(--text-3);
  background: transparent;
  border: 1px solid var(--border);
  border-radius: 999px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 12px;
  font-weight: 550;
  transform: translateX(-50%);
  transition: color 140ms var(--ease-out), border-color 140ms var(--ease-out);
}

.hero__scroll-cue:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.showcase {
  scroll-margin-top: calc(var(--header-h, 64px) + 12px);
}

.hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: clamp(32px, 5vw, 60px);
  align-items: center;
  padding-top: clamp(36px, 4.5vw, 56px);
  padding-bottom: clamp(36px, 4.5vw, 54px);
}

.hero__left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
}

.hero__meta {
  display: inline-flex;
  align-items: center;
  gap: 9px;
}

.hero__logo {
  display: block;
  width: 24px;
  height: 24px;
  object-fit: contain;
  border-radius: 6px;
}

.hero__version {
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 600;
}

.hero__title {
  margin-top: 22px;
  color: var(--text);
  font-size: clamp(2.6rem, 4.8vw, 4rem);
  font-weight: 800;
  line-height: 1.06;
  letter-spacing: -0.038em;
}

.hero__title span {
  color: var(--accent);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
}

.hero__secondary {
  background: var(--surface) !important;
  border: 1px solid var(--border-strong) !important;
}

.hero__secondary:hover:not(:disabled) {
  border-color: var(--accent) !important;
  color: var(--accent) !important;
}

.hero__cmd {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  max-width: 100%;
  margin-top: 20px;
  padding: 8px 9px 8px 14px;
  color: var(--text-2);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  cursor: pointer;
}

.hero__cmd:hover {
  border-color: var(--accent);
}

.hero__cmd code {
  overflow: hidden;
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hero__cmd span {
  padding: 4px 10px;
  color: var(--accent-ink);
  background: var(--accent-soft);
  border-radius: 7px;
  font-size: 11.5px;
  font-weight: 650;
  white-space: nowrap;
}

/* ---------- Code preview window ---------- */
.hero__right {
  min-width: 0;
}

.editor-shell {
  overflow: hidden;
  background: #eef2ff;
  border: 1px solid #d9e1ff;
  border-radius: 18px;
  box-shadow: 0 18px 44px rgba(0, 60, 171, 0.08);
}

:root[data-theme="night"] .editor-shell {
  background: #141c2c;
  border-color: #283650;
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.4);
}

.editor-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px 0;
}

.editor-tabs {
  display: flex;
  align-items: center;
  gap: 4px;
  overflow-x: auto;
}

.editor-tab {
  padding: 7px 12px;
  color: var(--text-3);
  background: transparent;
  border: 0;
  border-radius: 9px 9px 0 0;
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

.editor-tab:hover {
  color: var(--text);
}

.editor-tab.is-active {
  color: var(--text);
  background: var(--surface);
}

.editor-copy {
  padding: 4px 10px;
  color: var(--text-2);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 7px;
  cursor: pointer;
  font-size: 11.5px;
  font-weight: 600;
}

.editor-copy:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.editor-body {
  min-height: 212px;
  margin: 0 10px;
  padding: 18px 20px;
  overflow-x: auto;
  color: #1e293b;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 0 12px 12px 12px;
  font-family: var(--font-mono);
  font-size: 12.5px;
  line-height: 1.75;
}

:root[data-theme="night"] .editor-body {
  color: #dbe6f7;
}

.editor-body pre {
  margin: 0;
  white-space: pre;
  font: inherit;
}

.editor-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  padding: 10px 12px 12px;
}

.editor-chip {
  padding: 5px 10px;
  color: var(--text-2);
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(0, 82, 217, 0.16);
  border-radius: 8px;
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
}

:root[data-theme="night"] .editor-chip {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.1);
}

.editor-chip:hover,
.editor-chip.is-active {
  color: var(--accent-ink);
  background: var(--accent-soft);
  border-color: var(--accent);
}

.editor-spacer {
  flex: 1 1 auto;
}

/* ---------- Showcase ---------- */
.showcase {
  margin-top: 30px;
}

.showcase__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
}

.showcase__note {
  color: var(--text-3);
  font-size: 13px;
}

.showcase-panel {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 20px;
  box-shadow: var(--shadow-sm);
}

.showcase-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 22px 20px;
  border-right: 1px solid var(--border);
}

.showcase-col:last-child {
  border-right: 0;
}

.showcase-col--center {
  align-items: center;
  justify-content: space-between;
  text-align: center;
}

.col-head h3 {
  color: var(--text);
  font-size: 15px;
  font-weight: 730;
  line-height: 1.3;
}

.col-head p {
  margin-top: 3px;
  color: var(--text-3);
  font-size: 12.5px;
}

.col-head--center {
  text-align: center;
}

.switch-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 40px;
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--hairline);
  color: var(--text);
  font-size: 13px;
  font-weight: 600;
}

.two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.col-bottom-btn {
  margin-top: auto;
}

.badge-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

/* ---------- Blocks tab ---------- */
.blocks-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.block-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 22px 20px;
}

.block-head-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.avatar-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.group-stack {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.group-block__head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.group-block__head h3 {
  color: var(--text);
  font-size: 14.5px;
  font-weight: 730;
}

.group-block__head span {
  padding: 2px 7px;
  color: var(--accent-ink);
  background: var(--accent-soft);
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
}

.pref-list {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--hairline);
}

.pref-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  color: var(--text);
  font-size: 13px;
  font-weight: 550;
  border-bottom: 1px solid var(--hairline);
}

.usage-bars {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 6px 0;
}

/* ---------- Accent switcher strip ---------- */
.accent-section {
  margin-top: 22px;
}

.accent-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 18px;
  padding: 14px 20px;
}

.accent-bar__label {
  color: var(--text);
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
}

.accent-bar__swatches {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex: 1 1 auto;
}

.accent-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 32px;
  padding: 0 12px;
  color: var(--text-2);
  background: var(--surface-2);
  border: 1px solid transparent;
  border-radius: 10px;
  cursor: pointer;
  font-size: 12.5px;
  font-weight: 600;
}

.accent-pill i {
  width: 11px;
  height: 11px;
  border-radius: 4px;
}

.accent-pill:hover {
  color: var(--text);
  border-color: var(--border-strong);
}

.accent-pill.is-active {
  color: var(--accent-ink);
  background: var(--accent-soft);
  border-color: var(--accent);
}

.accent-bar__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* ---------- Component index ---------- */
.index-section {
  margin-top: 40px;
}

.index-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 16px;
}

.index-head h2 {
  color: var(--text);
  font-size: 19px;
  font-weight: 760;
  letter-spacing: -0.02em;
}

.index-more {
  color: var(--accent);
  font-size: 13px;
  font-weight: 600;
}

.index-more:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.catalog-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

.catalog-card {
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 16px 18px;
}

.catalog-card:hover {
  border-color: var(--accent);
  box-shadow: var(--shadow-md);
}

.catalog-card__head {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.catalog-card__head strong {
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 13.5px;
  font-weight: 700;
}

.catalog-card__head span {
  color: var(--accent-ink);
  font-size: 12px;
  font-weight: 600;
}

.catalog-card p {
  color: var(--text-3);
  font-size: 12.5px;
  line-height: 1.5;
}

.dialog-copy {
  color: var(--text-2);
  font-size: 13.5px;
  line-height: 1.7;
}

@media (max-width: 1080px) {
  .showcase-panel {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .showcase-col {
    border-bottom: 1px solid var(--border);
  }

  .showcase-col:nth-child(even) {
    border-right: 0;
  }

  .showcase-col:nth-last-child(-n + 2) {
    border-bottom: 0;
  }

  .catalog-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 940px) {
  .hero__grid,
  .blocks-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .catalog-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .showcase-panel,
  .catalog-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .showcase-col {
    border-right: 0;
    border-bottom: 1px solid var(--border);
  }

  .showcase-col:last-child {
    border-bottom: 0;
  }
}
</style>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import {
  YAccordion,
  YAlert,
  YAvatar,
  YBackTop,
  YBadge,
  YBarChart,
  YBreadcrumb,
  YButton,
  YCalendar,
  YCarousel,
  YCascader,
  YCheckbox,
  YCodeBlock,
  YColorPicker,
  YCommandPalette,
  YContextMenu,
  YDatePicker,
  YDescriptions,
  YDialog,
  YDivider,
  YDonutChart,
  YDrawer,
  YDropdown,
  YEmpty,
  YFileDrop,
  YGantt,
  YImage,
  YInput,
  YInputNumber,
  YKbd,
  YLineChart,
  YLocaleSwitch,
  YPagination,
  YPinInput,
  YPopover,
  YProgress,
  YRadarChart,
  YRadioGroup,
  YRate,
  YResult,
  YScrollbar,
  YSegmented,
  YSelect,
  YSkeleton,
  YSlider,
  YStat,
  YSteps,
  YSwitch,
  YTable,
  YTabs,
  YTag,
  YTagInput,
  YTextarea,
  YTimePicker,
  YTimeline,
  YTooltip,
  YTransfer,
  YTree,
  YWatermark,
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

const bentoWallRef = ref(null)
let masonryObserver = null
let masonryRaf = 0

function layoutMasonry() {
  const wall = bentoWallRef.value
  if (!wall) return
  const cards = wall.querySelectorAll(':scope > .bento-card')
  for (const card of cards) {
    const h = Math.ceil(card.getBoundingClientRect().height)
    const next = `span ${h + 16}`
    if (card.style.gridRowEnd !== next) {
      card.style.gridRowEnd = next
    }
  }
}

function scheduleMasonry() {
  if (typeof requestAnimationFrame === 'undefined') {
    layoutMasonry()
    return
  }
  if (masonryRaf) cancelAnimationFrame(masonryRaf)
  masonryRaf = requestAnimationFrame(() => {
    masonryRaf = 0
    layoutMasonry()
  })
}

function setupMasonryObserver() {
  if (masonryObserver) {
    masonryObserver.disconnect()
    masonryObserver = null
  }
  const wall = bentoWallRef.value
  if (!wall) return
  layoutMasonry()
  if (typeof ResizeObserver === 'undefined') return
  masonryObserver = new ResizeObserver(scheduleMasonry)
  masonryObserver.observe(wall)
  for (const card of wall.querySelectorAll(':scope > .bento-card')) {
    masonryObserver.observe(card)
  }
}

onMounted(() => {
  nextTick(setupMasonryObserver)
})

watch(showcaseTab, (tab) => {
  if (tab === 'overview') {
    nextTick(setupMasonryObserver)
  } else if (masonryObserver) {
    masonryObserver.disconnect()
    masonryObserver = null
  }
})

onBeforeUnmount(() => {
  if (authTimer) clearTimeout(authTimer)
  if (masonryRaf) cancelAnimationFrame(masonryRaf)
  if (masonryObserver) masonryObserver.disconnect()
})

function scrollToShowcase() {
  const el = document.getElementById('home-showcase')
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/* Bento wall state */
const bentoDate = ref('2026-12-26')
const bentoTime = ref('14:30')
const bentoColor = ref('#0052d9')
const bentoSlider = ref(42)
const bentoTagInput = ref(['Vue 3', 'UI'])
const bentoSlide = ref(0)
const bentoSlides = computed(() => [
  { badge: '01', title: t('64 Components', '64 个组件'), description: t('Vue 3 apps & docs.', '覆盖业务与文档场景。') },
  { badge: '02', title: t('CSS Variables', 'CSS 变量'), description: t('Light & dark themes.', '支持浅色与深色模式。') },
])
const bentoChartLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const bentoLineSeries = computed(() => [
  { name: t('Visits', '访问量'), data: [320, 480, 410, 620, 580, 740, 810], color: '#0052d9' },
  { name: t('Installs', '安装量'), data: [120, 190, 210, 280, 310, 390, 460], color: '#2ba471' },
])
const bentoBarItems = [
  { label: 'Elem', value: 8 },
  { label: 'Forms', value: 17 },
  { label: 'Data', value: 21 },
  { label: 'Nav', value: 5 },
  { label: 'Over', value: 8 },
  { label: 'Layout', value: 5 },
]
const bentoDonutItems = computed(() => [
  { label: t('Forms', '表单'), value: 17 },
  { label: t('Data Display', '数据展示'), value: 21 },
  { label: t('Overlays', '浮层'), value: 8 },
  { label: t('Others', '其他'), value: 18 },
])
const bentoSegmented = ref('week')
const bentoSegmentedOpts = computed(() => [
  { value: 'day', label: t('Day', '日') },
  { value: 'week', label: t('Week', '周') },
  { value: 'month', label: t('Month', '月') },
])
const bentoTransferVal = ref(['cal'])
const bentoTransferTitles = computed(() => [t('Available', '可选'), t('Selected', '已选')])
const bentoRateTexts = ['1', '2', '3', '4', '5']
const bentoTreeDefaultExpanded = ['packages']
const bentoTransferItems = [
  { key: 'seg', label: 'YSegmented' },
  { key: 'cal', label: 'YCalendar' },
  { key: 'cas', label: 'YCascader' },
  { key: 'rad', label: 'YRadarChart' },
]
const bentoCascaderVal = ref(['cn', 'sh', 'pd'])
const bentoCascaderOpts = [
  {
    value: 'cn',
    label: 'China',
    children: [
      { value: 'sh', label: 'Shanghai', children: [{ value: 'pd', label: 'Pudong' }, { value: 'ja', label: 'Jingan' }] },
      { value: 'sz', label: 'Shenzhen', children: [{ value: 'ns', label: 'Nanshan' }] },
    ],
  },
]
const bentoCalDate = ref('2026-12-27')
const bentoCalEvents = computed(() => [
  { date: '2026-12-26', title: 'v0.6.2', tone: 'success' },
  { date: '2026-12-27', title: t('CLI', '脚手架'), tone: 'info' },
])
const bentoRadarIndicators = computed(() => [
  { name: t('Forms', '表单'), max: 20 },
  { name: t('Charts', '图表'), max: 8 },
  { name: t('Overlays', '浮层'), max: 10 },
  { name: t('Layouts', '布局'), max: 8 },
  { name: t('Base', '基础'), max: 10 },
])
const bentoRadarSeries = computed(() => [
  { name: 'v0.6.2', values: [15, 4, 8, 4, 7], color: '#2ba471' },
  { name: 'Current', values: [17, 5, 8, 5, 8], color: '#0052d9' },
])
const bentoGanttTasks = computed(() => [
  { id: 1, title: t('Design tokens', '设计变量'), assignee: 'Lin', start: '2026-12-01', end: '2026-12-06', progress: 100, tone: 'success' },
  { id: 2, title: t('Core forms', '表单组件'), assignee: 'Wu', start: '2026-12-05', end: '2026-12-15', progress: 82, tone: 'accent' },
  { id: 3, title: t('Chart suite', '图表组件'), assignee: 'Chen', start: '2026-12-12', end: '2026-12-24', progress: 65, tone: 'warning' },
  { id: 4, title: t('Docs & release', '文档与发布'), assignee: 'Team', start: '2026-12-20', end: '2026-12-28', progress: 40, tone: 'accent' },
])
const bentoSelectedRows = ref([1])
const bentoSnippet = `import { createApp } from 'vue'\nimport JinyiaUI from '@jinyia-ui/ui'\nimport '@jinyia-ui/ui/style.css'\n\ncreateApp(App).use(JinyiaUI).mount('#app')`
const bentoPin = ref('432')
const bentoRate = ref(4)
const bentoFiles = ref([])
const bentoPage = ref(2)
const bentoStep = ref(2)
const bentoDrawerOpen = ref(false)
const bentoCmdOpen = ref(false)
const bentoTreeSelected = ref('forms')
const bentoLocale = ref('en')
const bentoTags = ref(['Vue 3', 'CSS Vars', 'MIT'])
const bentoSteps = computed(() => [
  { title: t('Install', '安装') },
  { title: t('Configure', '配置') },
  { title: t('Build', '构建') },
])
const bentoTreeNodes = [
  {
    id: 'packages',
    label: 'packages/',
    children: [
      { id: 'ui', label: 'ui/', note: '64' },
      { id: 'forms', label: 'theme/', note: '0.1.4' },
      { id: 'cli', label: 'create-docs/', note: '0.1.2' },
    ],
  },
  { id: 'docs', label: 'README.md' },
]
const bentoTableCols = computed(() => [
  { key: 'name', label: t('Package', '包名'), mono: true, sortable: true },
  { key: 'ver', label: t('Version', '版本'), sortable: true },
])
const bentoTableRows = [
  { id: 1, name: '@jinyia-ui/ui', ver: '0.6.3' },
  { id: 2, name: 'vuepress-theme', ver: '0.1.4' },
  { id: 3, name: 'create-docs', ver: '0.1.2' },
]
const bentoTimeline = computed(() => [
  { id: 1, title: t('v0.6.3 released', '发布 v0.6.3'), time: 'Dec 27', tone: 'success' },
  { id: 2, title: t('Added YScrollbar', '新增 YScrollbar'), time: 'Dec 26', tone: 'info' },
  { id: 3, title: t('MIT License', 'MIT 开源协议'), time: 'Dec 26', tone: 'neutral' },
])
const bentoDesc = computed(() => [
  { key: 'comp', label: t('Components', '组件数'), value: '64' },
  { key: 'accent', label: t('Accent', '主色'), value: '#0052D9' },
  { key: 'vue', label: 'Vue', value: '^3.4.0' },
  { key: 'lic', label: t('License', '许可'), value: 'MIT' },
])
const bentoDropdownItems = computed(() => [
  { key: 'docs', label: t('Open docs', '打开文档') },
  { key: 'theme', label: t('Explore theme', '查看主题') },
  { divider: true },
  { key: 'copy', label: t('Copy install', '复制安装命令') },
])
const bentoCmdGroups = computed(() => [
  {
    title: t('Navigation', '导航'),
    items: [
      { id: 'docs', label: t('Installation guide', '安装指南'), shortcut: 'G' },
      { id: 'comp', label: t('All 64 components', '全部 64 个组件'), shortcut: 'C' },
      { id: 'theme', label: t('Theme tokens', '主题变量'), shortcut: 'T' },
    ],
  },
])
const bentoBreadcrumbs = computed(() => [
  { label: t('Home', '首页') },
  { label: t('Components', '组件') },
  { label: 'Overview' },
])
const bentoRadio = ref('monthly')
const bentoRadioOpts = computed(() => [
  { value: 'monthly', label: t('Monthly', '按月') },
  { value: 'yearly', label: t('Yearly', '按年') },
])
const bentoAccordion = ref('a1')
const bentoAccordionItems = computed(() => [
  { value: 'a1', title: t('CSS variables', 'CSS 变量'), content: t('Override --accent after style.css.', '引入 style.css 后覆盖 --accent。') },
  { value: 'a2', title: t('Dark mode', '深色模式'), content: t('Set data-theme="night" on html.', '给 html 设置 data-theme="night"。') },
])
function onBentoDropdown(item) {
  if (item.key === 'docs') router.push('/docs')
  else if (item.key === 'theme') router.push('/theme')
  else copyInstallCmd()
}
function onBentoCmd(item) {
  if (item.id === 'docs') router.push('/docs')
  else if (item.id === 'comp') router.push('/components/button')
  else router.push('/theme')
}
function removeBentoTag(idx) {
  bentoTags.value.splice(idx, 1)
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
            <span class="hero__version">{{ t('v0.6.3 · 64 components · VuePress Theme', 'v0.6.3 · 64 个组件 · VuePress 主题') }}</span>
          </div>

          <h1 class="hero__title">
            Vue 3<br />
            <span>{{ t('UI Components', '组件库') }}</span>
          </h1>

          <div class="hero__actions">
            <YButton size="lg" @click="router.push('/docs')">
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

      <!-- Tab 1: Adaptive Bento card grid -->
      <div v-if="showcaseTab === 'overview'" ref="bentoWallRef" class="bento-wall">
        <div class="bento-card">
          <YInput
              v-model="email"
              :label="t('Your email', '您的电子邮箱')"
              placeholder="you@example.com"
              required
              :hint="t('Account notifications only.', '用于接收账户通知。')"
            />
            <YInput
              v-model="searchText"
              :label="t('Search', '搜索')"
              :placeholder="t('Search components...', '搜索组件...')"
              clearable
            >
              <template #suffix><YKbd size="sm">⌘K</YKbd></template>
            </YInput>
          </div>

          <div class="bento-card">
            <YDatePicker v-model="bentoDate" :label="t('Release date', '发布日期')" :locale="locale" clearable />
          </div>

          <div class="bento-card">
            <YTimePicker v-model="bentoTime" :label="t('Release time', '发布时间')" clearable />
          </div>

          <div class="bento-card">
            <YColorPicker v-model="bentoColor" :label="t('Accent color', '主题色')" size="sm" />
          </div>

          <div class="bento-card">
            <YSlider v-model="bentoSlider" :min="0" :max="100" :label="t('Threshold', '阈值')" />
          </div>

          <div class="bento-card">
            <YTagInput v-model="bentoTagInput" :label="t('Keywords', '关键词')" :max="6" />
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Notifications', '通知') }}</h3>
              <p>{{ t('Choose which updates you receive.', '选择您希望接收的通知。') }}</p>
            </div>
            <div class="switch-line">
              <span>{{ t('Email alerts', '交易提醒') }}</span>
              <YSwitch v-model="emailAlerts" :label="t('Email alerts', '交易提醒')" />
            </div>
            <div class="switch-line">
              <span>{{ t('Security alerts', '安全警报') }}</span>
              <YSwitch v-model="prefs.security" :label="t('Security alerts', '安全警报')" />
            </div>
            <div class="switch-line">
              <span>{{ t('Weekly digest', '每周摘要') }}</span>
              <YSwitch v-model="prefs.weekly" :label="t('Weekly digest', '每周摘要')" />
            </div>
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Recent activity', '最近动态') }}</h3>
            </div>
            <YTimeline :items="bentoTimeline" />
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Tags', '标签') }}</h3>
            </div>
            <div class="bento-row">
              <YTag v-for="(tag, idx) in bentoTags" :key="tag" tone="info" closable @close="removeBentoTag(idx)">{{ tag }}</YTag>
              <YButton v-if="bentoTags.length < 3" variant="outline" size="sm" @click="bentoTags = ['Vue 3', 'CSS Vars', 'MIT']">{{ t('Reset', '重置') }}</YButton>
            </div>
          </div>

          <div class="bento-card bento-card--center">
            <div class="col-head col-head--center">
              <h3>{{ t('Image preview', '图片预览') }}</h3>
            </div>
            <YImage src="/mark.png" alt="JINYIA UI" width="64px" height="64px" fit="contain" previewable />
          </div>

          <div class="bento-card bento-card--center">
            <YResult
              tone="success"
              :title="t('Ready to ship', '构建通过')"
              :description="t('All 64 components verified.', '64 个组件已通过校验。')"
            />
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Transfer funds', '资金划转') }}</h3>
              <p>{{ t('Internal account transfer.', '账户间转账。') }}</p>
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
              block
              @click="pushToast({ title: t('Transfer queued', '已提交划转'), message: formatMoney(amount), tone: 'info', duration: 2200 })"
            >
              {{ t('Confirm transfer', '确认划转') }}
            </YButton>
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Verify account', '验证账户') }}</h3>
              <p>{{ t('Enter the 6-digit code.', '输入 6 位验证码。') }}</p>
            </div>
            <YPinInput v-model="bentoPin" :length="6" />
          </div>

          <div class="bento-card">
            <YStat :label="t('Monthly revenue', '本月收入')" value="$48,200" delta="+12.5%" delta-tone="up" :note="t('Target 76% reached', '已完成目标 76%')" />
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Workspace files', '仓库目录') }}</h3>
            </div>
            <YTree v-model="bentoTreeSelected" :nodes="bentoTreeNodes" :default-expanded-ids="bentoTreeDefaultExpanded" />
          </div>

          <div class="bento-card">
            <YCarousel v-model="bentoSlide" :items="bentoSlides" height="196px" />
          </div>

          <div class="bento-card">
            <YEmpty :title="t('No drafts', '暂无草稿')" :description="t('Create a page to get started.', '新建页面后会显示在这里。')" compact>
              <template #action>
                <YButton size="sm" @click="router.push('/docs')">{{ t('Get started', '开始使用') }}</YButton>
              </template>
            </YEmpty>
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Badges', '状态徽章') }}</h3>
            </div>
            <div class="bento-row">
              <YBadge tone="info">{{ t('Active', '进行中') }}</YBadge>
              <YBadge tone="success">{{ t('Shipped', '已发布') }}</YBadge>
            </div>
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Range tabs', '切换标签') }}</h3>
            </div>
            <YTabs v-model="planRange" :items="planRangeItems" :label="t('Range', '周期')" />
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Notice', '提示信息') }}</h3>
            </div>
            <YAlert tone="info" compact>{{ t('Supports global or on-demand imports.', '支持全量注册和按需引入。') }}</YAlert>
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Report an issue', '报告错误') }}</h3>
              <p>{{ t('Submit a bug report.', '反馈使用中遇到的问题。') }}</p>
            </div>
            <YInput v-model="bugTitle" :label="t('Title', '标题')" :placeholder="t('Short summary', '简要描述问题')" />
            <div class="two-col">
              <YSelect v-model="severity" :label="t('Severity', '严重程度')" size="sm" :options="severityOptions" />
              <YSelect v-model="targetComp" :label="t('Component', '组件')" size="sm" :options="targetCompOptions" />
            </div>
            <YTextarea v-model="blockNote" :label="t('Steps', '重现步骤')" :rows="2" :placeholder="t('1. Open page...', '1. 打开页面...')" />
            <YCheckbox v-model="attachLog" :label="t('Include browser info', '附上浏览器信息')" />
            <YButton block @click="submitBug">{{ t('Submit issue', '提交错误') }}</YButton>
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Shortcuts', '快捷键') }}</h3>
            </div>
            <div class="bento-shortcut"><span>{{ t('Search', '搜索') }}</span><YKbd size="sm">Ctrl K</YKbd></div>
            <div class="bento-shortcut"><span>{{ t('Command palette', '命令面板') }}</span><YKbd size="sm">⌘ K</YKbd></div>
            <div class="bento-shortcut"><span>{{ t('Close dialog', '关闭弹窗') }}</span><YKbd size="sm">Esc</YKbd></div>
            <YButton variant="outline" size="sm" block @click="bentoCmdOpen = true">{{ t('Open Command Palette', '打开命令面板') }}</YButton>
          </div>

          <div class="bento-card bento-card--wide">
            <div class="col-head">
              <h3>{{ t('Packages', '仓库包') }}</h3>
            </div>
            <YTable v-model:selected-keys="bentoSelectedRows" :columns="bentoTableCols" :rows="bentoTableRows" selectable compact striped />
          </div>

          <div class="bento-card bento-card--wide">
            <YCodeBlock filename="main.js" :code="bentoSnippet" show-line-numbers />
          </div>

          <div class="bento-card bento-card--wide">
            <div class="col-head">
              <h3>{{ t('Weekly traffic', '周访问趋势') }}</h3>
              <p>YLineChart</p>
            </div>
            <YLineChart :labels="bentoChartLabels" :series="bentoLineSeries" :height="200" smooth area />
          </div>

          <div class="bento-card bento-card--wide">
            <div class="col-head">
              <h3>{{ t('Project timeline', '项目排期甘特图') }}</h3>
              <p>YGantt</p>
            </div>
            <YGantt :tasks="bentoGanttTasks" today="2026-12-20" />
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Category count', '分类统计') }}</h3>
              <p>YBarChart</p>
            </div>
            <YBarChart :items="bentoBarItems" :height="180" />
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Distribution', '组件占比') }}</h3>
              <p>YDonutChart</p>
            </div>
            <YDonutChart :items="bentoDonutItems" :size="140" :thickness="18" :center-label="t('Total', '总计')" :center-value="64" />
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Segmented', '分段控制器') }}</h3>
              <p>YSegmented</p>
            </div>
            <YSegmented v-model="bentoSegmented" :options="bentoSegmentedOpts" block />
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Cascader', '级联选择') }}</h3>
              <p>YCascader</p>
            </div>
            <YCascader v-model="bentoCascaderVal" :options="bentoCascaderOpts" size="sm" clearable />
          </div>

          <div class="bento-card bento-card--wide">
            <div class="col-head">
              <h3>{{ t('Transfer', '穿梭框') }}</h3>
              <p>YTransfer</p>
            </div>
            <YTransfer v-model="bentoTransferVal" :items="bentoTransferItems" :titles="bentoTransferTitles" filterable />
          </div>

          <div class="bento-card bento-card--wide">
            <div class="col-head">
              <h3>{{ t('Calendar', '日历面板') }}</h3>
              <p>YCalendar</p>
            </div>
            <YCalendar v-model="bentoCalDate" :events="bentoCalEvents" :locale="locale" compact />
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Radar', '雷达图') }}</h3>
              <p>YRadarChart</p>
            </div>
            <YRadarChart :indicators="bentoRadarIndicators" :series="bentoRadarSeries" :size="220" />
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Watermark', '水印容器') }}</h3>
              <p>YWatermark</p>
            </div>
            <YWatermark text="JINYIA UI">
              <div style="padding: 28px 14px; text-align: center; color: var(--text-2); background: var(--bg); border: 1px solid var(--border); border-radius: 10px; font-size: 12.5px;">
                {{ t('Protected content', '受保护的内容区域') }}
              </div>
            </YWatermark>
          </div>

          <div class="bento-card">
            <YDescriptions :title="t('Library info', '包信息')" :items="bentoDesc" :columns="2" bordered />
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Breadcrumb', '面包屑') }}</h3>
            </div>
            <YBreadcrumb :items="bentoBreadcrumbs" />
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Pagination', '分页') }}</h3>
            </div>
            <YPagination v-model="bentoPage" :total="60" :page-size="10" />
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Billing cycle', '计费周期') }}</h3>
            </div>
            <YRadioGroup v-model="bentoRadio" :options="bentoRadioOpts" direction="horizontal" />
          </div>

          <div class="bento-card bento-card--center">
            <YProgress variant="ring" :value="76" :sublabel="t('Ready', '已完成')" :size="96" />
            <div class="col-head col-head--center">
              <h3>{{ t('Release progress', '发布进度') }}</h3>
            </div>
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Modal & Drawer', '弹窗与抽屉') }}</h3>
            </div>
            <div class="bento-row" style="width: 100%;">
              <YButton variant="paper" style="flex: 1;" @click="dialogOpen = true">{{ t('Dialog', '弹窗') }}</YButton>
              <YButton variant="outline" style="flex: 1;" @click="bentoDrawerOpen = true">{{ t('Drawer', '抽屉') }}</YButton>
            </div>
          </div>

          <div class="bento-card">
            <div class="bento-row" style="justify-content: space-between;">
              <strong style="font-size: 14px; color: var(--text);">{{ t('Language', '语言切换') }}</strong>
              <YLocaleSwitch v-model="bentoLocale" size="sm" />
            </div>
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Team avatars', '团队成员') }}</h3>
            </div>
            <div class="bento-row">
              <YAvatar name="Alex Chen" size="sm" />
              <YAvatar name="Nina Wu" size="sm" />
              <YAvatar name="Lin Wei" size="sm" />
              <YAvatar name="Jinyia UI" size="sm" shape="rounded" />
              <span class="bento-note">+12</span>
            </div>
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Rating', '评分') }}</h3>
            </div>
            <YRate v-model="bentoRate" :texts="bentoRateTexts" />
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Setup steps', '接入步骤') }}</h3>
            </div>
            <YSteps v-model:current="bentoStep" :items="bentoSteps" clickable />
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Quick overlays', '浮层与反馈') }}</h3>
            </div>
            <div class="bento-row">
              <YPopover :title="t('Quick tip', '说明')" placement="top">
                <YButton variant="outline" size="sm">Popover</YButton>
                <template #content><p style="margin: 0; font-size: 13px; color: var(--text-2);">{{ t('Auto-flips near viewport edges.', '靠近视口边缘自动翻转。') }}</p></template>
              </YPopover>
              <YDropdown :items="bentoDropdownItems" @select="onBentoDropdown">
                <YButton variant="outline" size="sm">Dropdown</YButton>
              </YDropdown>
              <YTooltip :text="t('Hover tooltip', '悬停提示')" placement="top">
                <YButton variant="paper" size="sm">Tooltip</YButton>
              </YTooltip>
            </div>
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Context menu', '右键菜单') }}</h3>
            </div>
            <YContextMenu :items="bentoDropdownItems" @select="onBentoDropdown">
              <div style="padding: 16px 12px; text-align: center; border: 1px dashed var(--border-strong); border-radius: 10px; color: var(--text-2); font-size: 12.5px;">
                {{ t('Right-click here for menu', '在此区域点击鼠标右键') }}
              </div>
            </YContextMenu>
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Scrollbar', '滚动条') }}</h3>
            </div>
            <YScrollbar height="100px" always>
              <div style="padding: 8px 12px; display: flex; flex-direction: column; gap: 8px;">
                <span class="bento-note">{{ t('Line 1: drag thumb or click track.', '第 1 行：拖动滑块或点击轨道。') }}</span>
                <span class="bento-note">{{ t('Line 2: fixed page progress at top.', '第 2 行：顶栏下方为阅读进度条。') }}</span>
                <span class="bento-note">{{ t('Line 3: sample overflow line.', '第 3 行：示例滚动内容。') }}</span>
                <span class="bento-note">{{ t('Line 4: sample overflow line.', '第 4 行：示例滚动内容。') }}</span>
              </div>
            </YScrollbar>
          </div>

          <div class="bento-card">
            <YFileDrop v-model="bentoFiles" :label="t('Drop files', '拖入文件')" :max-size="5" />
          </div>

          <div class="bento-card">
            <YAccordion v-model="bentoAccordion" :items="bentoAccordionItems" />
          </div>

          <div class="bento-card">
            <div class="col-head">
              <h3>{{ t('Skeleton', '骨架屏') }}</h3>
            </div>
            <YSkeleton :lines="2" />
          </div>

          <div class="bento-card">
            <div class="bento-row" style="justify-content: space-between;">
              <YBackTop contained label="Top" />
              <RouterLink to="/components/button" class="index-more">{{ t('All 64 components →', '全部 64 个组件 →') }}</RouterLink>
            </div>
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

    <YDrawer v-model="bentoDrawerOpen" :title="t('Preview drawer', '抽屉预览')" side="right" size="sm">
      <p class="dialog-copy">{{ t('Slide-over drawer for details, filters, or mobile navigation.', '侧边抽屉可用于详情、筛选面板或移动端导航。') }}</p>
      <template #footer>
        <YButton size="sm" @click="bentoDrawerOpen = false">{{ t('Close', '关闭') }}</YButton>
      </template>
    </YDrawer>

    <YCommandPalette v-model="bentoCmdOpen" :groups="bentoCmdGroups" :shortcut="false" @select="onBentoCmd" />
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

/* ---------- Adaptive Bento Wall (Masonry) ---------- */
.bento-wall {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  grid-auto-rows: 1px;
  grid-auto-flow: dense;
  column-gap: 16px;
  row-gap: 0;
  align-items: start;
}

.bento-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 16px;
  padding: 18px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  min-width: 0;
}

.bento-card--wide {
  grid-column: span 2;
}

.bento-card--center {
  align-items: center;
  text-align: center;
}

.bento-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.bento-note {
  color: var(--text-3);
  font-size: 12px;
  font-weight: 600;
}

.bento-shortcut {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 0;
  color: var(--text-2);
  font-size: 13px;
  border-bottom: 1px solid var(--hairline);
}

.bento-shortcut:last-of-type {
  border-bottom: 0;
}

@media (max-width: 680px) {
  .bento-wall {
    grid-template-columns: minmax(0, 1fr);
  }

  .bento-card--wide {
    grid-column: span 1;
  }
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
}

:root[data-theme="night"] .editor-shell {
  background: #141c2c;
  border-color: #283650;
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
  .hero {
    min-height: auto;
  }

  .hero__scroll-cue {
    position: static;
    transform: none;
    align-self: center;
    margin: 0 0 24px;
  }

  .hero__grid,
  .blocks-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .catalog-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .hero__grid {
    gap: 24px;
    padding-top: 28px;
    padding-bottom: 24px;
  }

  .hero__title {
    font-size: clamp(2.15rem, 11vw, 2.8rem);
  }

  .hero__actions {
    width: 100%;
    gap: 10px;
  }

  .hero__cmd {
    width: 100%;
    justify-content: space-between;
  }

  .editor-bar {
    flex-wrap: wrap;
    gap: 6px;
  }

  .bento-card {
    padding: 15px;
    border-radius: 15px;
  }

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

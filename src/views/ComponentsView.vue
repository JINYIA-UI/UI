<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  YAccordion,
  YAdminLayout,
  YAlert,
  YAppShell,
  YAvatar,
  YBackTop,
  YBadge,
  YBarChart,
  YBreadcrumb,
  YButton,
  YCalendar,
  YCard,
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
  YDocsLayout,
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
import { allComponents, componentGroups, findComponentBySlug } from '@/data/components'
import EditOnGithub from '@/components/EditOnGithub.vue'
import { useLocale } from '@/composables/useLocale'
import { clearToasts, pushToast } from '@/composables/useToast'
import { copyText } from '@/lib/clipboard'
import { highlightCode } from '@/lib/highlight'

const route = useRoute()
const { locale, t } = useLocale()

const activeSlug = computed(() => String(route.params.slug || 'button'))
const current = computed(() => findComponentBySlug(activeSlug.value))

const GROUP_MD_MAP = {
  Elements: 'elements.md',
  Forms: 'forms.md',
  'Data Display': 'data-display.md',
  Navigation: 'navigation.md',
  Overlays: 'overlays.md',
  Layouts: 'layouts.md',
}
const editUrl = computed(() => {
  const file = GROUP_MD_MAP[current.value.group?.en] || 'README.md'
  return `https://github.com/JINYIA-UI/ui/edit/ui/packages/vuepress-theme/template/docs/components/${file}`
})

const currentIndex = computed(() =>
  allComponents.findIndex((item) => item.slug === current.value.slug),
)
const prevComp = computed(() =>
  currentIndex.value > 0 ? allComponents[currentIndex.value - 1] : null,
)
const nextComp = computed(() =>
  currentIndex.value < allComponents.length - 1 ? allComponents[currentIndex.value + 1] : null,
)

function tr(obj) {
  if (typeof obj === 'string') return obj
  return locale.value === 'zh' ? obj.zh : obj.en
}

const importLine = computed(
  () => `import { ${current.value.name} } from '@jinyia-ui/ui'`,
)

async function copyInstall() {
  const ok = await copyText('npm i @jinyia-ui/ui')
  pushToast({
    title: ok ? t('Copied', '已复制') : t('Copy failed', '复制失败'),
    message: ok ? 'npm i @jinyia-ui/ui' : '',
    tone: ok ? 'success' : 'warning',
    duration: 2000,
  })
}

async function copyImport() {
  const ok = await copyText(importLine.value)
  pushToast({
    title: ok ? t('Copied import', '已复制引入语句') : t('Copy failed', '复制失败'),
    tone: ok ? 'success' : 'warning',
    duration: 2000,
  })
}

/* Sidebar filter */
const sidebarFilter = ref('')
const sidebarOpen = ref(false)
const filteredGroups = computed(() => {
  const kw = sidebarFilter.value.trim().toLowerCase()
  if (!kw) return componentGroups
  return componentGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        [item.name, item.title.en, item.title.zh, item.slug].some((f) => f.toLowerCase().includes(kw)),
      ),
    }))
    .filter((group) => group.items.length > 0)
})

/* Playground canvas mode */
const canvasMode = ref('grid') // 'grid' | 'clean' | 'dark'
const showExampleCode = ref(false)

watch(activeSlug, () => {
  sidebarOpen.value = false
  showExampleCode.value = false
})

watch(locale, () => {
  document.title = `${current.value.name} ${tr(current.value.title)} · JINYIA UI`
})

/* Playground states */
const btn = reactive({ variant: 'ink', size: 'md', loading: false, disabled: false, block: false, label: 'Try me' })
const tabsState = reactive({ value: 'week', showMeta: true, hasDisabled: true })
const tabsItems = computed(() => [
  { value: 'day', label: t('Daily', '今日'), meta: tabsState.showMeta ? 4 : undefined },
  { value: 'week', label: t('Weekly', '本周'), meta: tabsState.showMeta ? 12 : undefined },
  { value: 'month', label: t('Monthly', '本月'), meta: tabsState.showMeta ? 36 : undefined },
  ...(tabsState.hasDisabled ? [{ value: 'off', label: t('Disabled', '禁用'), disabled: true }] : []),
])
const badgeState = reactive({ tone: 'indigo', size: 'md', label: 'In progress' })
const tagState = reactive({ tone: 'info', size: 'md', closable: true, items: ['Vue 3', 'CSS', 'Tokens'] })
function removeTag(index) {
  tagState.items.splice(index, 1)
  if (!tagState.items.length) {
    setTimeout(() => { tagState.items = ['Vue 3', 'CSS', 'Tokens'] }, 900)
  }
}
const avatarState = reactive({ name: 'Jinyia UI', size: 'md', shape: 'circle' })
const inputState = reactive({ value: '', size: 'md', clearable: true, showCount: true, disabled: false, required: false, hasError: false })
const textareaState = reactive({ value: '', rows: 3, showCount: true, disabled: false, hasError: false })
const selectState = reactive({ value: 'vue', size: 'md', disabled: false, hasError: false })
const selectOptions = computed(() => [
  { value: 'vue', label: 'Vue 3', note: 'Composition API' },
  { value: 'vite', label: 'Vite', note: t('Build tool', '构建工具') },
  { value: 'css', label: 'CSS Variables', note: t('Theming', '主题变量') },
  { value: 'old', label: t('Disabled item', '禁用项'), disabled: true },
])
const switchState = reactive({ checked: true, size: 'md', showLabel: true, disabled: false })
const checkboxState = reactive({ checked: true, withDesc: true, disabled: false })
const radioState = reactive({ value: 'standard', direction: 'vertical', disabled: false })
const radioOptions = computed(() => [
  { value: 'standard', label: t('Standard', '标准模式'), note: t('Default spacing.', '常规间距') },
  { value: 'compact', label: t('Compact', '紧凑模式'), note: t('Compact spacing.', '紧凑间距') },
  { value: 'locked', label: t('Disabled option', '禁用选项'), disabled: true },
])
const progressState = reactive({ variant: 'bar', tone: 'accent', value: 64, showValue: true })
const alertState = reactive({ tone: 'info', withTitle: true, compact: false, closable: false, key: 0 })
const cardState = reactive({ padding: 'md', hoverable: true, withFooter: true })
const accordionState = reactive({ value: 'a', multiple: false })
const accordionItems = computed(() => [
  { value: 'a', title: t('How do I customize colors?', '如何自定义主题色？'), content: t('Override --accent and --button-primary after importing style.css.', '引入 style.css 后覆盖 --accent 和 --button-primary。') },
  { value: 'b', title: t('Does it support dark mode?', '是否支持深色模式？'), content: t('Set data-theme="night" on html or call useAppearance().toggleTheme().', '给 html 设置 data-theme="night"，或调用 useAppearance().toggleTheme()。') },
  { value: 'c', title: t('Can I import one component?', '是否支持按需引入？'), content: t('Import any component directly from @jinyia-ui/ui.', '直接从 @jinyia-ui/ui 导入所需组件。') },
])
const emptyState = reactive({ compact: false, withAction: true })
const dialogState = reactive({ open: false, size: 'md', showClose: true, closeOnOverlay: true })
const toastState = reactive({ tone: 'info', duration: 4200 })

/* New v0.4 component playground states */
const dividerState = reactive({ direction: 'horizontal', label: 'OR', align: 'center', dashed: false })
const numState = reactive({ value: 1200, size: 'md', prefix: '$', suffix: '', step: 100, disabled: false, hasError: false })
const statState = reactive({ tone: 'accent', deltaTone: 'up', delta: '+14.2%' })
const skeletonState = reactive({ variant: 'text', lines: 3, animated: true })
const tableState = reactive({ striped: false, compact: false, empty: false })
const tableColumns = computed(() => [
  { key: 'name', label: t('Component', '组件'), mono: true },
  { key: 'group', label: t('Group', '分组') },
  { key: 'status', label: t('Status', '状态') },
  { key: 'version', label: t('Version', '版本'), align: 'right' },
])
const tableRows = computed(() => [
  { id: 1, name: 'YTable', group: t('Data Display', '数据展示'), status: 'Ready', version: '0.4.0' },
  { id: 2, name: 'YSteps', group: t('Navigation', '导航组件'), status: 'Ready', version: '0.4.0' },
  { id: 3, name: 'YDrawer', group: t('Overlays', '弹窗与提示'), status: 'Ready', version: '0.4.0' },
  { id: 4, name: 'YInputNumber', group: t('Forms', '表单组件'), status: 'Ready', version: '0.4.0' },
])
const crumbState = reactive({ separator: '/' })
const crumbItems = computed(() => [
  { label: t('Home', '首页'), href: '#/components/button' },
  { label: t('Components', '组件'), href: '#/components/breadcrumb' },
  { label: 'YBreadcrumb' },
])
function onCrumbSelect(item) {
  pushToast({ title: t('Navigated', '已点击层级'), message: item.label, tone: 'info', duration: 1800 })
}
const paginationState = reactive({ page: 3, total: 120, pageSize: 10, siblingCount: 1, disabled: false })
const stepsState = reactive({ current: 2, direction: 'horizontal', clickable: true })
const stepsItems = computed(() => [
  { title: t('Install', '安装依赖'), description: t('Add @jinyia-ui/ui', '安装 @jinyia-ui/ui') },
  { title: t('Configure', '引入样式'), description: t('Load style.css', '导入基础样式') },
  { title: t('Build', '使用组件'), description: t('Use any component', '按需使用组件') },
])
const drawerState = reactive({ open: false, side: 'right', size: 'md', showClose: true, closeOnOverlay: true })
const tooltipState = reactive({ placement: 'top', text: 'Copied to clipboard', disabled: false })

/* New v0.5 component playground states */
const kbdState = reactive({ size: 'md' })
const pinState = reactive({ value: '42', length: 6, mask: false, hasError: false, disabled: false })
const rateState = reactive({ value: 4, size: 'md', allowClear: true, readonly: false, disabled: false })
const rateTexts = computed(() => [
  t('Poor', '较差'),
  t('Fair', '一般'),
  t('Good', '不错'),
  t('Great', '推荐'),
  t('Excellent', '很好'),
])
const fileState = reactive({ files: [], multiple: true, disabled: false })
function onFileReject(info) {
  pushToast({
    title: t('File too large', '文件超过限制'),
    message: `${info.file.name} (> ${info.maxSize} MB)`,
    tone: 'warning',
    duration: 2400,
  })
}
const descState = reactive({ columns: 2, bordered: false })
const descItems = computed(() => [
  { key: 'pkg', label: t('Package', '包名'), value: '@jinyia-ui/ui' },
  { key: 'ver', label: t('Version', '版本'), value: '0.5.0' },
  { key: 'peer', label: t('Peer dependency', '前置依赖'), value: 'vue ^3.4.0' },
  { key: 'license', label: t('License', '协议'), value: 'MIT' },
])
const timelineItems = computed(() => [
  { id: 1, title: t('v0.5 released', '发布 v0.5'), time: '2026-12-26', tone: 'accent', description: t('Added 8 components and enabled transition motion.', '新增 8 个组件并启用组件过渡动画。') },
  { id: 2, title: t('v0.4 released', '发布 v0.4'), time: '2026-12-26', tone: 'success', description: t('Added table, steps, drawer, and pagination.', '新增表格、步骤条、抽屉与分页组件。') },
  { id: 3, title: t('v0.3 docs update', '更新 v0.3 文档'), time: '2026-12-25', tone: 'neutral', description: t('Introduced three-column documentation layout.', '上线三栏文档布局与实时代码预览。') },
])
const popoverState = reactive({ placement: 'bottom', title: 'Quick note' })
const dropdownState = reactive({ placement: 'bottom-start' })

/* New v0.6 layout playground states */
const shellState = reactive({ withSidebar: false, showThemeToggle: true })
const shellNav = computed(() => [
  { label: t('Docs', '文档'), active: true },
  { label: t('Components', '组件') },
  { label: t('Theme', '主题') },
])
const shellSidebar = computed(() => [
  {
    title: t('Guide', '指南'),
    items: [
      { label: t('Install', '安装'), active: true },
      { label: t('Usage', '用法') },
    ],
  },
])
const docsState = reactive({ filterable: true })
const docsToc = computed(() => [
  { id: 'overview', text: t('Overview', '概述'), level: 2 },
  { id: 'options', text: t('Options', '配置项'), level: 2 },
])
const adminState = reactive({ collapsed: false, activeKey: 'overview' })
const scrollbarAlways = ref(true)
const colorVal = ref('#0052d9')
const carouselIdx = ref(0)
const carouselItems = computed(() => [
  { key: 1, badge: '01', title: t('Tencent Blue', '腾讯蓝'), description: t('Default #0052d9 accent across all components.', '默认主色 #0052d9。') },
  { key: 2, badge: '02', title: t('VuePress 2 Theme', 'VuePress 2 主题'), description: t('Bilingual docs starter with logo included.', '自带站点 Logo 与中英双语模板。') },
  { key: 3, badge: '03', title: t('CSS Variables', 'CSS 变量'), description: t('Override tokens globally after style.css.', '引入样式后直接覆盖变量。') },
])
const codeSample = `import { createApp } from 'vue'\nimport JinyiaUI from '@jinyia-ui/ui'\nimport '@jinyia-ui/ui/style.css'\nimport App from './App.vue'\n\ncreateApp(App).use(JinyiaUI).mount('#app')`
const codeLineNums = ref(true)
const timeVal = ref('14:30')
const sliderVal = ref(42)
const tagInputVal = ref(['Vue 3', 'UI'])
const ctxItems = computed(() => [
  { key: 'copy', label: t('Copy', '复制'), note: '⌘C' },
  { key: 'rename', label: t('Rename', '重命名') },
  { divider: true },
  { key: 'del', label: t('Delete', '删除'), danger: true },
])
const demoLocale = ref('en')
const dateState = reactive({ value: '2026-12-26', clearable: true, size: 'md' })
const treeState = reactive({ selected: 'elements' })
const treeNodes = [
  {
    id: 'docs',
    label: 'docs/',
    children: [
      { id: 'guide', label: 'guide/README.md', note: '指南' },
      {
        id: 'components',
        label: 'components/',
        children: [
          { id: 'elements', label: 'elements.md', note: '7' },
          { id: 'forms', label: 'forms.md', note: '11' },
        ],
      },
    ],
  },
  { id: 'theme', label: 'theme/README.md', note: '变量' },
]
const cmdOpen = ref(false)
const cmdGroups = computed(() => [
  {
    title: t('Navigation', '导航'),
    items: [
      { id: 'home', label: t('Go to Home', '回到首页'), shortcut: 'G H' },
      { id: 'guide', label: t('Open Guide', '打开指南'), shortcut: 'G D' },
    ],
  },
  {
    title: t('Actions', '操作'),
    items: [
      { id: 'copy', label: t('Copy install command', '复制安装命令'), note: 'npm install @jinyia-ui/ui' },
    ],
  },
])
function onCmdSelect(item) {
  pushToast({ title: item.label, tone: 'info', duration: 2000 })
}
const adminGroups = computed(() => [
  {
    title: t('Workspace', '工作台'),
    items: [
      { key: 'overview', label: t('Overview', '概览'), active: adminState.activeKey === 'overview' },
      { key: 'users', label: t('Users', '用户'), badge: '24', active: adminState.activeKey === 'users' },
      { key: 'settings', label: t('Settings', '设置'), active: adminState.activeKey === 'settings' },
    ],
  },
])
const dropdownItems = computed(() => [
  { key: 'edit', label: t('Edit', '编辑'), note: 'E' },
  { key: 'duplicate', label: t('Duplicate', '复制副本'), note: '⌘D' },
  { key: 'archive', label: t('Archive', '归档'), disabled: true },
  { divider: true },
  { key: 'delete', label: t('Delete', '删除'), danger: true, note: '⌫' },
])
function onDropdownSelect(item) {
  pushToast({
    title: t('Action selected', '已执行操作'),
    message: item.label,
    tone: item.danger ? 'danger' : 'info',
    duration: 2000,
  })
}

/* Multi-scenario examples state */
const exProgress = reactive({ a: 32, b: 64, c: 82, d: 46 })
const exRadio = ref('monthly')
const exRadioOptions = computed(() => [
  { value: 'monthly', label: t('Monthly', '按月') },
  { value: 'yearly', label: t('Yearly', '按年') },
])
const demoChartLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const demoLineSeries = computed(() => [
  { name: t('Visits', '访问量'), data: [320, 480, 410, 620, 580, 740, 810], color: '#0052d9' },
  { name: t('Installs', '安装量'), data: [120, 190, 210, 280, 310, 390, 460], color: '#2ba471' },
])
const demoBarItems = [
  { label: 'Elements', value: 7 },
  { label: 'Forms', value: 15 },
  { label: 'Data', value: 19 },
  { label: 'Nav', value: 5 },
  { label: 'Overlays', value: 8 },
  { label: 'Layouts', value: 4 },
]
const demoBarDir = ref('vertical')
const demoBarDirOpts = computed(() => [
  { value: 'vertical', label: t('Vertical', '纵向') },
  { value: 'horizontal', label: t('Horizontal', '横向') },
])
const demoGanttTasks = computed(() => [
  { id: 1, title: t('Design tokens', '设计变量'), assignee: 'Lin', start: '2026-12-01', end: '2026-12-06', progress: 100, tone: 'success' },
  { id: 2, title: t('Core forms', '表单组件'), assignee: 'Wu', start: '2026-12-05', end: '2026-12-15', progress: 82, tone: 'accent' },
  { id: 3, title: t('Chart suite', '图表组件'), assignee: 'Chen', start: '2026-12-12', end: '2026-12-24', progress: 65, tone: 'warning' },
  { id: 4, title: t('Docs & release', '文档与发布'), assignee: 'Team', start: '2026-12-20', end: '2026-12-28', progress: 40, tone: 'accent' },
])
const demoDonutItems = computed(() => [
  { label: t('Forms', '表单'), value: 17 },
  { label: t('Data Display', '数据展示'), value: 21 },
  { label: t('Overlays', '浮层'), value: 8 },
  { label: t('Others', '其他'), value: 18 },
])
const demoSegmented = ref('week')
const demoSegmentedOpts = computed(() => [
  { value: 'day', label: t('Day', '日') },
  { value: 'week', label: t('Week', '周') },
  { value: 'month', label: t('Month', '月') },
])
const demoTransferVal = ref(['docs'])
const demoTransferItems = computed(() => [
  { key: 'btn', label: 'YButton', description: t('Elements', '基础') },
  { key: 'cal', label: 'YCalendar', description: t('Data', '数据') },
  { key: 'docs', label: 'YDocsLayout', description: t('Layouts', '布局') },
  { key: 'chart', label: 'YRadarChart', description: t('Charts', '图表') },
])
const demoCascaderVal = ref(['cn', 'sh', 'pd'])
const demoCascaderOpts = [
  {
    value: 'cn',
    label: 'China',
    children: [
      { value: 'sh', label: 'Shanghai', children: [{ value: 'pd', label: 'Pudong' }, { value: 'ja', label: 'Jingan' }] },
      { value: 'sz', label: 'Shenzhen', children: [{ value: 'ns', label: 'Nanshan' }] },
    ],
  },
  {
    value: 'us',
    label: 'USA',
    children: [{ value: 'ca', label: 'California', children: [{ value: 'sf', label: 'San Francisco' }] }],
  },
]
const demoCalDate = ref('2026-12-27')
const demoCalEvents = computed(() => [
  { date: '2026-12-26', title: t('v0.6.2 Tag', 'v0.6.2 发布'), tone: 'success' },
  { date: '2026-12-27', title: t('CLI Update', '脚手架升级'), tone: 'info' },
  { date: '2026-12-29', title: t('Review', '代码评审'), tone: 'warning' },
])
const demoRadarIndicators = computed(() => [
  { name: t('Forms', '表单'), max: 25 },
  { name: t('Charts', '图表'), max: 10 },
  { name: t('Overlays', '浮层'), max: 10 },
  { name: t('Layouts', '布局'), max: 8 },
  { name: t('Elements', '基础'), max: 10 },
])
const demoRadarSeries = computed(() => [
  { name: 'v0.6.2', values: [15, 4, 8, 4, 7], color: '#2ba471' },
  { name: 'v0.7.0', values: [17, 5, 8, 5, 8], color: '#0052d9' },
])

function resetPlayground() {
  canvasMode.value = 'grid'
  btn.variant = 'ink'; btn.size = 'md'; btn.loading = false; btn.disabled = false; btn.block = false; btn.label = 'Try me'
  tabsState.value = 'week'; tabsState.showMeta = true; tabsState.hasDisabled = true
  badgeState.tone = 'indigo'; badgeState.size = 'md'; badgeState.label = 'In progress'
  tagState.tone = 'info'; tagState.size = 'md'; tagState.closable = true; tagState.items = ['Vue 3', 'CSS', 'Tokens']
  avatarState.name = 'Jinyia UI'; avatarState.size = 'md'; avatarState.shape = 'circle'
  inputState.value = ''; inputState.size = 'md'; inputState.clearable = true; inputState.showCount = true; inputState.disabled = false; inputState.hasError = false
  textareaState.value = ''; textareaState.rows = 3; textareaState.showCount = true; textareaState.disabled = false; textareaState.hasError = false
  selectState.value = 'vue'; selectState.size = 'md'; selectState.disabled = false; selectState.hasError = false
  switchState.checked = true; switchState.size = 'md'; switchState.showLabel = true; switchState.disabled = false
  checkboxState.checked = true; checkboxState.withDesc = true; checkboxState.disabled = false
  radioState.value = 'standard'; radioState.direction = 'vertical'; radioState.disabled = false
  progressState.variant = 'bar'; progressState.tone = 'accent'; progressState.value = 64; progressState.showValue = true
  alertState.tone = 'info'; alertState.withTitle = true; alertState.compact = false; alertState.closable = false; alertState.key += 1
  cardState.padding = 'md'; cardState.hoverable = true; cardState.withFooter = true
  accordionState.value = 'a'; accordionState.multiple = false
  emptyState.compact = false; emptyState.withAction = true
  dialogState.size = 'md'; dialogState.showClose = true; dialogState.closeOnOverlay = true
  toastState.tone = 'info'; toastState.duration = 4200
  dividerState.direction = 'horizontal'; dividerState.label = 'OR'; dividerState.align = 'center'; dividerState.dashed = false
  numState.value = 1200; numState.size = 'md'; numState.prefix = '$'; numState.suffix = ''; numState.step = 100; numState.disabled = false; numState.hasError = false
  statState.tone = 'accent'; statState.deltaTone = 'up'; statState.delta = '+14.2%'
  skeletonState.variant = 'text'; skeletonState.lines = 3; skeletonState.animated = true
  tableState.striped = false; tableState.compact = false; tableState.empty = false
  crumbState.separator = '/'
  paginationState.page = 3; paginationState.total = 120; paginationState.pageSize = 10; paginationState.siblingCount = 1; paginationState.disabled = false
  stepsState.current = 2; stepsState.direction = 'horizontal'; stepsState.clickable = true
  drawerState.side = 'right'; drawerState.size = 'md'; drawerState.showClose = true; drawerState.closeOnOverlay = true
  tooltipState.placement = 'top'; tooltipState.text = 'Copied to clipboard'; tooltipState.disabled = false
  kbdState.size = 'md'
  pinState.value = '42'; pinState.length = 6; pinState.mask = false; pinState.hasError = false; pinState.disabled = false
  rateState.value = 4; rateState.size = 'md'; rateState.allowClear = true; rateState.readonly = false; rateState.disabled = false
  fileState.files = []; fileState.multiple = true; fileState.disabled = false
  descState.columns = 2; descState.bordered = false
  popoverState.placement = 'bottom'; popoverState.title = 'Quick note'
  dropdownState.placement = 'bottom-start'
  shellState.withSidebar = false; shellState.showThemeToggle = true
  docsState.filterable = true
  adminState.collapsed = false; adminState.activeKey = 'overview'
}

function triggerToast(tone = toastState.tone) {
  const titles = {
    ink: t('Notice', '提示'),
    info: t('Info', '信息'),
    success: t('Saved', '已保存'),
    warning: t('Warning', '提醒'),
    danger: t('Error', '错误'),
  }
  pushToast({
    title: titles[tone] || t('Notice', '提示'),
    message: t('Hover to pause.', '悬停时暂停关闭。'),
    tone,
    duration: Number(toastState.duration),
  })
}

let alertResetTimer = null
function onAlertClose() {
  alertResetTimer = setTimeout(() => { alertState.key += 1 }, 1500)
}

/* Active section highlight for right TOC (rAF scroll-spy) */
const activeSection = ref('sec-playground')
const COMP_SECTIONS = ['sec-playground', 'sec-examples', 'sec-props', 'sec-events', 'sec-slots']
let spyRaf = 0

function updateActiveSection() {
  spyRaf = 0
  if (typeof window === 'undefined') return
  const present = COMP_SECTIONS.filter((id) => document.getElementById(id))
  if (!present.length) return
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
    activeSection.value = present[present.length - 1]
    return
  }
  let currentId = present[0]
  for (const id of present) {
    const el = document.getElementById(id)
    if (el && el.getBoundingClientRect().top <= 128) {
      currentId = id
    }
  }
  activeSection.value = currentId
}

function onScrollSpy() {
  if (spyRaf) return
  spyRaf = window.requestAnimationFrame(updateActiveSection)
}

function scrollActiveSidebarItem() {
  if (typeof document === 'undefined') return
  const el = document.querySelector('.docs-sidebar .docs-link.is-active')
  el?.scrollIntoView?.({ block: 'nearest' })
}

onMounted(() => {
  updateActiveSection()
  scrollActiveSidebarItem()
  window.addEventListener('scroll', onScrollSpy, { passive: true })
  window.addEventListener('resize', onScrollSpy, { passive: true })
})

watch(activeSlug, () => {
  activeSection.value = 'sec-playground'
  setTimeout(() => {
    updateActiveSection()
    scrollActiveSidebarItem()
  }, 60)
})

onBeforeUnmount(() => {
  if (alertResetTimer) clearTimeout(alertResetTimer)
  if (spyRaf) window.cancelAnimationFrame(spyRaf)
  window.removeEventListener('scroll', onScrollSpy)
  window.removeEventListener('resize', onScrollSpy)
})

function scrollToSection(id) {
  activeSection.value = id
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const liveCode = computed(() => {
  switch (current.value.slug) {
    case 'button': {
      const attrs = []
      if (btn.variant !== 'ink') attrs.push(`variant="${btn.variant}"`)
      if (btn.size !== 'md') attrs.push(`size="${btn.size}"`)
      if (btn.loading) attrs.push('loading')
      if (btn.disabled) attrs.push('disabled')
      if (btn.block) attrs.push('block')
      return `<YButton${attrs.length ? ' ' + attrs.join(' ') : ''}>${btn.label}</YButton>`
    }
    case 'tabs':
      return `<YTabs v-model="active" :items="items" label="Range" />`
    case 'badge':
      return `<YBadge tone="${badgeState.tone}"${badgeState.size !== 'md' ? ` size="${badgeState.size}"` : ''}>${badgeState.label}</YBadge>`
    case 'tag':
      return `<YTag tone="${tagState.tone}"${tagState.size !== 'md' ? ` size="${tagState.size}"` : ''}${tagState.closable ? ' closable' : ''}>Vue 3</YTag>`
    case 'avatar':
      return `<YAvatar name="${avatarState.name}" size="${avatarState.size}" shape="${avatarState.shape}" />`
    case 'input':
      return `<YInput v-model="value" label="Name"${inputState.size !== 'md' ? ` size="${inputState.size}"` : ''}${inputState.clearable ? ' clearable' : ''}${inputState.showCount ? ' show-count :maxlength="24"' : ''}${inputState.hasError ? ' error="Required"' : ''} />`
    case 'textarea':
      return `<YTextarea v-model="bio" label="Notes" :rows="${textareaState.rows}"${textareaState.showCount ? ' show-count :maxlength="160"' : ''}${textareaState.hasError ? ' error="Too short"' : ''} />`
    case 'select':
      return `<YSelect v-model="value" label="Stack" :options="options"${selectState.size !== 'md' ? ` size="${selectState.size}"` : ''}${selectState.disabled ? ' disabled' : ''} />`
    case 'switch':
      return `<YSwitch v-model="enabled" label="Auto-save"${switchState.showLabel ? ' show-label' : ''}${switchState.size !== 'md' ? ` size="${switchState.size}"` : ''} />`
    case 'checkbox':
      return `<YCheckbox v-model="checked" label="Keyboard navigation"${checkboxState.withDesc ? ' description="Tab loop and Escape support"' : ''} />`
    case 'radio':
      return `<YRadioGroup v-model="mode" label="Layout" direction="${radioState.direction}" :options="options" />`
    case 'progress':
      return `<YProgress v-model:value="progress"${progressState.variant === 'ring' ? ' variant="ring" sublabel="Done"' : ' label="Syncing"'}${progressState.tone !== 'accent' ? ` tone="${progressState.tone}"` : ''} />`
    case 'alert':
      return `<YAlert tone="${alertState.tone}"${alertState.withTitle ? ' title="Heads up"' : ''}${alertState.compact ? ' compact' : ''}${alertState.closable ? ' closable' : ''}>Your changes are ready.</YAlert>`
    case 'card':
      return `<YCard title="Card title" subtitle="Short note" padding="${cardState.padding}"${cardState.hoverable ? ' hoverable' : ''}>\n  <p>Main content goes here.</p>\n</YCard>`
    case 'accordion':
      return `<YAccordion v-model="open" :items="items"${accordionState.multiple ? ' multiple' : ''} />`
    case 'empty':
      return `<YEmpty title="No results" description="Try another keyword."${emptyState.compact ? ' compact' : ''} />`
    case 'dialog':
      return `<YDialog v-model="open" title="Dialog title" size="${dialogState.size}" />`
    case 'toast':
      return `pushToast({ title: 'Saved', message: 'Changes are live.', tone: '${toastState.tone}', duration: ${toastState.duration} })`
    case 'divider': {
      const attrs = []
      if (dividerState.direction !== 'horizontal') attrs.push(`direction="${dividerState.direction}"`)
      if (dividerState.direction === 'horizontal' && dividerState.label) attrs.push(`label="${dividerState.label}"`)
      if (dividerState.direction === 'horizontal' && dividerState.align !== 'center') attrs.push(`align="${dividerState.align}"`)
      if (dividerState.dashed) attrs.push('dashed')
      return `<YDivider${attrs.length ? ' ' + attrs.join(' ') : ''} />`
    }
    case 'input-number': {
      const attrs = [`v-model="amount"`, `label="Amount"`, `:min="0"`, `:max="5000"`, `:step="${numState.step}"`]
      if (numState.prefix) attrs.push(`prefix="${numState.prefix}"`)
      if (numState.suffix) attrs.push(`suffix="${numState.suffix}"`)
      if (numState.size !== 'md') attrs.push(`size="${numState.size}"`)
      if (numState.disabled) attrs.push('disabled')
      if (numState.hasError) attrs.push('error="Invalid amount"')
      return `<YInputNumber ${attrs.join(' ')} />`
    }
    case 'stat':
      return `<YStat label="Active users" value="12,480" delta="${statState.delta}" delta-tone="${statState.deltaTone}" tone="${statState.tone}" note="vs last 30 days" />`
    case 'skeleton': {
      const anim = skeletonState.animated ? '' : ' :animated="false"'
      if (skeletonState.variant === 'text') return `<YSkeleton :lines="${skeletonState.lines}"${anim} />`
      if (skeletonState.variant === 'circle') return `<YSkeleton variant="circle" width="48px" height="48px"${anim} />`
      return `<YSkeleton variant="rect" height="96px"${anim} />`
    }
    case 'table': {
      const attrs = [':columns="columns"', ':rows="rows"']
      if (tableState.striped) attrs.push('striped')
      if (tableState.compact) attrs.push('compact')
      return `<YTable ${attrs.join(' ')} />`
    }
    case 'breadcrumb':
      return `<YBreadcrumb :items="items"${crumbState.separator !== '/' ? ` separator="${crumbState.separator}"` : ''} />`
    case 'pagination':
      return `<YPagination v-model="page" :total="${paginationState.total}" :page-size="${paginationState.pageSize}" :sibling-count="${paginationState.siblingCount}"${paginationState.disabled ? ' disabled' : ''} />`
    case 'steps':
      return `<YSteps v-model:current="step" :items="items" direction="${stepsState.direction}"${stepsState.clickable ? ' clickable' : ''} />`
    case 'drawer':
      return `<YDrawer v-model="open" title="Settings" side="${drawerState.side}" size="${drawerState.size}" />`
    case 'tooltip':
      return `<YTooltip text="${tooltipState.text}" placement="${tooltipState.placement}"${tooltipState.disabled ? ' disabled' : ''}>\n  <YButton variant="outline">Hover me</YButton>\n</YTooltip>`
    case 'kbd':
      return `<YKbd${kbdState.size !== 'md' ? ` size="${kbdState.size}"` : ''}>⌘</YKbd> <YKbd${kbdState.size !== 'md' ? ` size="${kbdState.size}"` : ''}>K</YKbd>`
    case 'pin-input':
      return `<YPinInput v-model="code" :length="${pinState.length}" label="Verification code"${pinState.mask ? ' mask' : ''}${pinState.hasError ? ' error="Invalid code"' : ''}${pinState.disabled ? ' disabled' : ''} />`
    case 'rate':
      return `<YRate v-model="score"${rateState.size !== 'md' ? ` size="${rateState.size}"` : ''}${!rateState.allowClear ? ' :allow-clear="false"' : ''}${rateState.readonly ? ' readonly' : ''}${rateState.disabled ? ' disabled' : ''} />`
    case 'file-drop':
      return `<YFileDrop v-model="files" label="Click or drop files here" hint="PNG, JPG or PDF up to 5 MB" :max-size="5"${!fileState.multiple ? ' :multiple="false"' : ''}${fileState.disabled ? ' disabled' : ''} />`
    case 'descriptions':
      return `<YDescriptions title="Package info" :items="items" :columns="${descState.columns}"${descState.bordered ? ' bordered' : ''} />`
    case 'timeline':
      return `<YTimeline :items="events" />`
    case 'popover':
      return `<YPopover title="${popoverState.title}" placement="${popoverState.placement}">\n  <YButton variant="outline">Open popover</YButton>\n  <template #content="{ close }">\n    <p>Popover details go here.</p>\n  </template>\n</YPopover>`
    case 'dropdown':
      return `<YDropdown :items="items" placement="${dropdownState.placement}" @select="onSelect">\n  <YButton variant="outline">Actions</YButton>\n</YDropdown>`
    case 'app-shell':
      return `<YAppShell brand="My Site" logo="/mark.png" :nav="nav"${shellState.withSidebar ? ' :sidebar="sidebar"' : ''}${!shellState.showThemeToggle ? ' :show-theme-toggle="false"' : ''}>\n  <p>Main page content</p>\n</YAppShell>`
    case 'docs-layout':
      return `<YDocsLayout :sidebar="sidebar" :toc="toc"${docsState.filterable ? ' filterable' : ''} :prev="prev" :next="next">\n  <p>Markdown or page content</p>\n</YDocsLayout>`
    case 'admin-layout':
      return `<YAdminLayout v-model:collapsed="collapsed" brand="Admin" logo="/mark.png" title="Overview" :nav-groups="groups">\n  <p>Dashboard content</p>\n</YAdminLayout>`
    case 'date-picker':
      return `<YDatePicker v-model="date" label="Release date"${dateState.size === 'sm' ? ' size="sm"' : ''}${dateState.clearable ? ' clearable' : ''} />`
    case 'tree':
      return `<YTree v-model="selected" :nodes="nodes" :default-expanded-ids="['docs', 'components']" />`
    case 'command-palette':
      return `<YCommandPalette v-model="open" :groups="groups" @select="onSelect" />`
    case 'back-top':
      return `<YBackTop :visibility-height="280" label="Top" />`
    case 'locale-switch':
      return `<YLocaleSwitch v-model="locale" size="sm" />`
    case 'scrollbar':
      return `<YScrollbar height="200px"${scrollbarAlways.value ? ' always' : ''}>\n  <div class="content">...</div>\n</YScrollbar>\n\n<!-- Or fixed reading bar -->\n<YScrollbar mode="page" />`
    case 'color-picker':
      return `<YColorPicker v-model="color" label="Accent color" />`
    case 'carousel':
      return `<YCarousel v-model="index" :items="slides" height="200px" />`
    case 'code-block':
      return `<YCodeBlock filename="main.js" :code="code"${codeLineNums.value ? ' show-line-numbers' : ''} />`
    case 'time-picker':
      return `<YTimePicker v-model="time" label="Time" clearable />`
    case 'slider':
      return `<YSlider v-model="value" :min="0" :max="100" label="Opacity" />`
    case 'tag-input':
      return `<YTagInput v-model="tags" label="Keywords" :max="6" />`
    case 'image':
      return `<YImage src="/mark.png" alt="JINYIA UI" width="120px" height="120px" fit="contain" previewable />`
    case 'result':
      return `<YResult tone="success" title="Published" description="Package is live on npm." />`
    case 'line-chart':
      return `<YLineChart :labels="labels" :series="series" :height="220" smooth area />`
    case 'bar-chart':
      return `<YBarChart :items="items" direction="${demoBarDir.value}" :height="200" clickable />`
    case 'gantt':
      return `<YGantt :tasks="tasks" today="2026-12-20" />`
    case 'donut-chart':
      return `<YDonutChart :items="items" center-label="Total" :center-value="64" />`
    case 'segmented':
      return `<YSegmented v-model="period" :options="options" />`
    case 'transfer':
      return `<YTransfer v-model="selected" :items="items" filterable />`
    case 'cascader':
      return `<YCascader v-model="path" :options="options" label="Region" clearable />`
    case 'calendar':
      return `<YCalendar v-model="date" :events="events" locale="${locale.value}" />`
    case 'radar-chart':
      return `<YRadarChart :indicators="indicators" :series="series" :size="250" />`
    case 'watermark':
      return `<YWatermark text="JINYIA UI">\n  <div style="padding: 40px;">Protected content</div>\n</YWatermark>`
    case 'context-menu':
      return `<YContextMenu :items="items" @select="onSelect">\n  <div>Right-click here</div>\n</YContextMenu>`
    default:
      return ''
  }
})

const exampleCode = computed(() => {
  switch (current.value.slug) {
    case 'button':
      return `<YButton>Primary</YButton>\n<YButton variant="outline">Outline</YButton>\n<YButton variant="paper">Paper</YButton>\n<YButton variant="danger">Danger</YButton>\n<YButton variant="quiet">Quiet</YButton>`
    case 'badge':
      return `<YBadge tone="indigo">Info</YBadge>\n<YBadge tone="moss">Success</YBadge>\n<YBadge tone="ochre">Warning</YBadge>\n<YBadge tone="cinnabar">Danger</YBadge>\n<YBadge tone="ink">Neutral</YBadge>`
    case 'tag':
      return `<YTag tone="info">Vue 3</YTag>\n<YTag tone="success">Ready</YTag>\n<YTag tone="warning">Draft</YTag>\n<YTag tone="danger">Blocked</YTag>`
    case 'avatar':
      return `<YAvatar name="Jinyia UI" size="sm" />\n<YAvatar name="Alex Chen" size="md" />\n<YAvatar name="Nina Wu" size="lg" shape="rounded" />`
    case 'progress':
      return `<YProgress v-model:value="a" label="Accent" />\n<YProgress v-model:value="b" tone="success" label="Success" />\n<YProgress variant="ring" :value="76" sublabel="Done" :size="88" />`
    case 'alert':
      return `<YAlert tone="info" compact>Info banner</YAlert>\n<YAlert tone="success" compact>Success banner</YAlert>\n<YAlert tone="warning" compact>Warning banner</YAlert>\n<YAlert tone="danger" compact>Danger banner</YAlert>`
    case 'divider':
      return `<YDivider label="Section A" align="left" />\n<YDivider label="OR" />\n<YDivider dashed />\n<span>Edit</span><YDivider direction="vertical" /><span>Delete</span>`
    case 'input-number':
      return `<YInputNumber v-model="amount" label="Budget" prefix="$" :min="0" :max="5000" :step="100" />\n<YInputNumber v-model="qty" label="Quantity" suffix="pcs" size="sm" :min="1" :max="20" />`
    case 'stat':
      return `<YStat label="Monthly users" value="12,480" delta="+14.2%" delta-tone="up" tone="accent" />\n<YStat label="Uptime" value="99.98%" delta="Stable" tone="success" />\n<YStat label="Open bugs" value="4" delta="-3" delta-tone="down" tone="warning" />`
    case 'skeleton':
      return `<div style="display: flex; gap: 12px; align-items: center;">\n  <YSkeleton variant="circle" width="44px" height="44px" />\n  <YSkeleton :lines="2" />\n</div>`
    case 'table':
      return `<YTable :columns="columns" :rows="rows" striped>\n  <template #cell-status="{ value }">\n    <YBadge tone="success" size="sm">{{ value }}</YBadge>\n  </template>\n</YTable>`
    case 'breadcrumb':
      return `<YBreadcrumb :items="items" separator="/" />\n<YBreadcrumb :items="items" separator="›" />`
    case 'pagination':
      return `<YPagination v-model="page" :total="120" :page-size="10" />\n<YPagination v-model="page" :total="40" :page-size="10" />`
    case 'steps':
      return `<YSteps v-model:current="step" :items="items" clickable />\n<YSteps :current="2" :items="items" direction="vertical" />`
    case 'drawer':
      return `<YDrawer v-model="open" title="Quick settings" side="right" size="md">\n  <p>Panel content goes here.</p>\n</YDrawer>`
    case 'tooltip':
      return `<YTooltip text="Top tooltip" placement="top"><YButton variant="outline" size="sm">Top</YButton></YTooltip>\n<YTooltip text="Bottom tooltip" placement="bottom"><YButton variant="outline" size="sm">Bottom</YButton></YTooltip>`
    case 'kbd':
      return `<YKbd>⌘</YKbd> + <YKbd>K</YKbd>\n<YKbd size="sm">Esc</YKbd>`
    case 'pin-input':
      return `<YPinInput v-model="code" :length="4" label="4-digit PIN" />`
    case 'rate':
      return `<YRate v-model="score" size="sm" />\n<YRate v-model="score" size="md" :texts="texts" />\n<YRate v-model="score" size="lg" readonly />`
    case 'file-drop':
      return `<YFileDrop v-model="files" accept="image/*" :max-size="5" hint="Images up to 5 MB" />`
    case 'descriptions':
      return `<YDescriptions title="Package info" :items="items" :columns="2" bordered />`
    case 'timeline':
      return `<YTimeline :items="events" />`
    case 'popover':
      return `<YPopover title="Details" placement="top">\n  <YButton variant="outline" size="sm">Top</YButton>\n</YPopover>`
    case 'dropdown':
      return `<YDropdown :items="items" placement="bottom-end">\n  <YButton variant="outline" size="sm">More</YButton>\n</YDropdown>`
    default:
      return liveCode.value
  }
})

async function copyCode(text) {
  const ok = await copyText(text)
  pushToast({
    title: ok ? t('Copied', '已复制') : t('Copy failed', '复制失败'),
    tone: ok ? 'success' : 'warning',
    duration: 2000,
  })
}

const opt = (arr) => arr.map((v) => ({ value: v, label: v }))
const variantOptions = opt(['ink', 'outline', 'paper', 'quiet', 'danger'])
const size3 = opt(['sm', 'md', 'lg'])
const size2 = opt(['sm', 'md'])
const tones5 = opt(['info', 'success', 'warning', 'danger', 'neutral'])
const badgeTones = opt(['indigo', 'moss', 'ochre', 'cinnabar', 'ink'])
const progressTones = opt(['accent', 'success', 'warning', 'danger'])
const shapes = opt(['circle', 'rounded'])
const dirs = opt(['vertical', 'horizontal'])
const align3 = opt(['left', 'center', 'right'])
const statTones = opt(['accent', 'success', 'warning', 'danger', 'none'])
const deltaTones = opt(['up', 'down', 'neutral'])
const skeletonVariants = opt(['text', 'rect', 'circle'])
const placements = opt(['top', 'bottom', 'left', 'right'])
const dropdownPlacements = opt(['bottom-start', 'bottom-end', 'top-start', 'top-end'])
const sides = opt(['right', 'left'])
</script>

<template>
  <div class="container docs-layout">
    <div class="docs-mobile-bar">
      <YButton variant="outline" size="sm" @click="sidebarOpen = !sidebarOpen">
        {{ sidebarOpen ? t('Hide menu', '收起目录') : `${t('Components', '组件目录')} (${current.name})` }}
      </YButton>
    </div>

    <!-- Left sticky sidebar -->
    <aside class="docs-sidebar" :class="{ 'is-open': sidebarOpen }" :aria-label="t('Components list', '组件目录')">
      <YInput v-model="sidebarFilter" size="sm" clearable :placeholder="t('Filter 54...', '筛选 54 个组件...')" />

      <nav class="docs-sidebar__nav">
        <div v-for="group in filteredGroups" :key="group.key" class="docs-group">
          <p class="docs-group__title">
            {{ tr(group.title) }}
            <span>{{ group.items.length }}</span>
          </p>
          <RouterLink
            v-for="item in group.items"
            :key="item.slug"
            :to="`/components/${item.slug}`"
            class="docs-link"
            :class="{ 'is-active': item.slug === current.slug }"
          >
            <span>{{ item.name }}</span>
            <small>{{ tr(item.title) }}</small>
          </RouterLink>
        </div>
      </nav>
    </aside>

    <!-- Main docs content -->
    <article class="docs-content">
      <header class="docs-header">
        <nav class="docs-crumb" aria-label="Breadcrumb">
          <RouterLink to="/components/button">{{ t('Components', '组件') }}</RouterLink>
          <span>/</span>
          <span>{{ tr(current.group) }}</span>
          <span>/</span>
          <strong>{{ current.name }}</strong>
        </nav>

        <h1 class="docs-title">
          {{ current.name }}
          <span>{{ tr(current.title) }}</span>
        </h1>
        <p class="docs-summary">{{ tr(current.summary) }}</p>

        <button type="button" class="import-bar" @click="copyImport">
          <code v-html="highlightCode(importLine)"></code>
          <span>{{ t('Copy', '复制') }}</span>
        </button>
      </header>

      <!-- Playground -->
      <section id="sec-playground" class="docs-section">
        <div class="sec-head-row">
          <h2 class="docs-h2">{{ t('Playground', '交互演示') }}</h2>
          <div class="canvas-toolbar">
            <div class="mode-switch" role="group" :aria-label="t('Canvas background', '画布背景')">
              <button type="button" :class="{ 'is-active': canvasMode === 'grid' }" @click="canvasMode = 'grid'">
                {{ t('Grid', '点阵') }}
              </button>
              <button type="button" :class="{ 'is-active': canvasMode === 'clean' }" @click="canvasMode = 'clean'">
                {{ t('Clean', '纯白') }}
              </button>
              <button type="button" :class="{ 'is-active': canvasMode === 'dark' }" @click="canvasMode = 'dark'">
                {{ t('Dark', '暗底') }}
              </button>
            </div>
            <button type="button" class="reset-btn" @click="resetPlayground">
              {{ t('Reset', '重置') }}
            </button>
          </div>
        </div>

        <div class="card playground">
          <div
            class="playground__stage"
            :class="{
              'stage-dots': canvasMode === 'grid',
              'stage-clean': canvasMode === 'clean',
              'stage-dark': canvasMode === 'dark',
            }"
            :data-theme="canvasMode === 'dark' ? 'night' : undefined"
          >
            <div v-if="current.slug === 'button'" :style="btn.block ? { width: '100%' } : undefined">
              <YButton :variant="btn.variant" :size="btn.size" :loading="btn.loading" :disabled="btn.disabled" :block="btn.block" @click="triggerToast('success')">
                {{ btn.label }}
              </YButton>
            </div>

            <YTabs v-else-if="current.slug === 'tabs'" v-model="tabsState.value" :items="tabsItems" :label="t('Tabs preview', '分段标签预览')" />

            <YBadge v-else-if="current.slug === 'badge'" :tone="badgeState.tone" :size="badgeState.size">
              {{ badgeState.label }}
            </YBadge>

            <div v-else-if="current.slug === 'tag'" class="stage-row">
              <YTag v-for="(item, idx) in tagState.items" :key="item" :tone="tagState.tone" :size="tagState.size" :closable="tagState.closable" @close="removeTag(idx)">
                {{ item }}
              </YTag>
            </div>

            <div v-else-if="current.slug === 'avatar'" class="stage-row">
              <YAvatar :name="avatarState.name" :size="avatarState.size" :shape="avatarState.shape" />
              <YAvatar name="Alex Chen" :size="avatarState.size" :shape="avatarState.shape" />
              <YAvatar name="Nina Wu" :size="avatarState.size" :shape="avatarState.shape" />
            </div>

            <div v-else-if="current.slug === 'input'" class="stage-box">
              <YInput v-model="inputState.value" :label="t('Name', '名称')" :placeholder="t('Enter text', '请输入内容')" :size="inputState.size" :clearable="inputState.clearable" :show-count="inputState.showCount" :maxlength="24" :required="inputState.required" :disabled="inputState.disabled" :error="inputState.hasError ? t('Please enter a value', '请填写有效内容') : ''" />
            </div>

            <div v-else-if="current.slug === 'textarea'" class="stage-box">
              <YTextarea v-model="textareaState.value" :label="t('Notes', '备注说明')" :placeholder="t('Write a short note...', '填写补充说明...')" :rows="textareaState.rows" :maxlength="160" :show-count="textareaState.showCount" :disabled="textareaState.disabled" :error="textareaState.hasError ? t('Please add more detail', '请输入更多内容') : ''" />
            </div>

            <div v-else-if="current.slug === 'select'" class="stage-box">
              <YSelect v-model="selectState.value" :label="t('Stack', '技术栈')" :options="selectOptions" :size="selectState.size" :disabled="selectState.disabled" :error="selectState.hasError ? t('Pick one option', '请选择一项') : ''" />
            </div>

            <YSwitch v-else-if="current.slug === 'switch'" v-model="switchState.checked" :label="t('Auto-save', '自动保存')" :show-label="switchState.showLabel" :size="switchState.size" :disabled="switchState.disabled" />

            <YCheckbox v-else-if="current.slug === 'checkbox'" v-model="checkboxState.checked" :label="t('Keyboard navigation', '启用键盘导航')" :description="checkboxState.withDesc ? t('Tab loop and Escape support', '支持 Tab 循环和 Esc 关闭') : ''" :disabled="checkboxState.disabled" />

            <div v-else-if="current.slug === 'radio'" class="stage-box">
              <YRadioGroup v-model="radioState.value" :label="t('Layout density', '布局密度')" :direction="radioState.direction" :options="radioOptions" :disabled="radioState.disabled" />
            </div>

            <div v-else-if="current.slug === 'progress'" class="stage-box stage-center">
              <YProgress v-model:value="progressState.value" :variant="progressState.variant" :tone="progressState.tone" :show-value="progressState.showValue" :label="progressState.variant === 'bar' ? t('Syncing (drag me)', '同步进度（可拖动）') : ''" :sublabel="progressState.variant === 'ring' ? t('Done', '完成度') : ''" :size="112" />
            </div>

            <div v-else-if="current.slug === 'alert'" class="stage-box">
              <YAlert :key="alertState.key" :tone="alertState.tone" :title="alertState.withTitle ? t('Heads up', '提示') : ''" :compact="alertState.compact" :closable="alertState.closable" @close="onAlertClose">
                {{ t('Changes saved.', '更改已保存。') }}
              </YAlert>
            </div>

            <div v-else-if="current.slug === 'card'" class="stage-box">
              <YCard :title="t('Project summary', '项目概览')" :subtitle="t('Updated 5 minutes ago', '5 分钟前更新')" :padding="cardState.padding" :hoverable="cardState.hoverable">
                <template #extra><YBadge tone="success" size="sm">{{ t('Active', '进行中') }}</YBadge></template>
                <p>{{ t('Group forms, metrics, or notes.', '用于分组展示表单、数据或说明内容。') }}</p>
                <template v-if="cardState.withFooter" #footer>
                  <YButton variant="quiet" size="sm">{{ t('Cancel', '取消') }}</YButton>
                  <YButton size="sm">{{ t('Save', '保存') }}</YButton>
                </template>
              </YCard>
            </div>

            <div v-else-if="current.slug === 'accordion'" class="stage-box">
              <YAccordion v-model="accordionState.value" :items="accordionItems" :multiple="accordionState.multiple" />
            </div>

            <div v-else-if="current.slug === 'empty'" class="stage-box">
              <YEmpty :title="t('No results', '暂无结果')" :description="t('Try adjusting your search or reset filters.', '请更换关键词或重置筛选。')" :compact="emptyState.compact">
                <template v-if="emptyState.withAction" #action><YButton variant="outline" size="sm">{{ t('Reset', '重置') }}</YButton></template>
              </YEmpty>
            </div>

            <YButton v-else-if="current.slug === 'dialog'" @click="dialogState.open = true">
              {{ t('Open dialog', '打开弹窗') }} ({{ dialogState.size }})
            </YButton>

            <div v-else-if="current.slug === 'toast'" class="stage-row">
              <YButton @click="triggerToast(toastState.tone)">{{ t('Show toast', '弹出提示') }}</YButton>
              <YButton variant="outline" @click="clearToasts">{{ t('Clear all', '全部清空') }}</YButton>
            </div>

            <div v-else-if="current.slug === 'divider'" class="stage-box">
              <template v-if="dividerState.direction === 'horizontal'">
                <p class="ex-hint">{{ t('Top content block', '上方内容区域') }}</p>
                <YDivider :label="dividerState.label" :align="dividerState.align" :dashed="dividerState.dashed" />
                <p class="ex-hint">{{ t('Bottom content block', '下方内容区域') }}</p>
              </template>
              <div v-else class="stage-row">
                <span class="ex-hint">{{ t('Docs', '文档') }}</span>
                <YDivider direction="vertical" :dashed="dividerState.dashed" />
                <span class="ex-hint">{{ t('Components', '组件') }}</span>
                <YDivider direction="vertical" :dashed="dividerState.dashed" />
                <span class="ex-hint">{{ t('Theme', '主题') }}</span>
              </div>
            </div>

            <div v-else-if="current.slug === 'input-number'" class="stage-box">
              <YInputNumber
                v-model="numState.value"
                :label="t('Amount', '金额')"
                :prefix="numState.prefix"
                :suffix="numState.suffix"
                :min="0"
                :max="5000"
                :step="Number(numState.step)"
                :size="numState.size"
                :disabled="numState.disabled"
                :error="numState.hasError ? t('Enter a valid amount', '请输入有效数字') : ''"
                :hint="t('Use −/+ buttons or Up/Down arrow keys.', '支持加减按钮与上下方向键调节。')"
              />
            </div>

            <div v-else-if="current.slug === 'stat'" class="stage-box">
              <YStat
                :label="t('Active users', '活跃用户')"
                value="12,480"
                :delta="statState.delta"
                :delta-tone="statState.deltaTone"
                :tone="statState.tone"
                :note="t('Compared to the previous 30 days', '对比过去 30 天')"
              />
            </div>

            <div v-else-if="current.slug === 'skeleton'" class="stage-box">
              <div v-if="skeletonState.variant === 'circle'" class="stage-row">
                <YSkeleton variant="circle" width="48px" height="48px" :animated="skeletonState.animated" />
                <div style="flex: 1 1 180px; min-width: 140px;">
                  <YSkeleton :lines="2" :animated="skeletonState.animated" />
                </div>
              </div>
              <YSkeleton v-else :variant="skeletonState.variant" :lines="Number(skeletonState.lines)" :animated="skeletonState.animated" />
            </div>

            <div v-else-if="current.slug === 'table'" class="stage-box stage-wide">
              <YTable
                :columns="tableColumns"
                :rows="tableState.empty ? [] : tableRows"
                :striped="tableState.striped"
                :compact="tableState.compact"
                :empty-text="t('No components match.', '暂无数据。')"
              >
                <template #cell-status="{ value }">
                  <YBadge tone="success" size="sm">{{ value }}</YBadge>
                </template>
              </YTable>
            </div>

            <YBreadcrumb
              v-else-if="current.slug === 'breadcrumb'"
              :items="crumbItems"
              :separator="crumbState.separator"
              @select="onCrumbSelect"
            />

            <YPagination
              v-else-if="current.slug === 'pagination'"
              v-model="paginationState.page"
              :total="Number(paginationState.total)"
              :page-size="Number(paginationState.pageSize)"
              :sibling-count="Number(paginationState.siblingCount)"
              :disabled="paginationState.disabled"
            />

            <div v-else-if="current.slug === 'steps'" class="stage-box stage-wide">
              <YSteps
                v-model:current="stepsState.current"
                :items="stepsItems"
                :direction="stepsState.direction"
                :clickable="stepsState.clickable"
              />
            </div>

            <YButton v-else-if="current.slug === 'drawer'" @click="drawerState.open = true">
              {{ t('Open drawer', '打开抽屉') }} ({{ drawerState.side }})
            </YButton>

            <YTooltip
              v-else-if="current.slug === 'tooltip'"
              :text="tooltipState.text"
              :placement="tooltipState.placement"
              :disabled="tooltipState.disabled"
            >
              <YButton variant="outline">{{ t('Hover or focus me', '悬停或聚焦触发') }}</YButton>
            </YTooltip>

            <div v-else-if="current.slug === 'kbd'" class="stage-row">
              <YKbd :size="kbdState.size">⌘</YKbd>
              <span class="ex-hint">+</span>
              <YKbd :size="kbdState.size">K</YKbd>
              <span class="ex-hint">/</span>
              <YKbd :size="kbdState.size">Ctrl</YKbd>
              <span class="ex-hint">+</span>
              <YKbd :size="kbdState.size">Shift</YKbd>
              <span class="ex-hint">+</span>
              <YKbd :size="kbdState.size">P</YKbd>
            </div>

            <div v-else-if="current.slug === 'pin-input'" class="stage-box">
              <YPinInput
                v-model="pinState.value"
                :length="Number(pinState.length)"
                :mask="pinState.mask"
                :disabled="pinState.disabled"
                :label="t('Verification code', '验证码')"
                :hint="t('Paste a full code or use arrow keys.', '支持粘贴完整验证码或方向键切换。')"
                :error="pinState.hasError ? t('Invalid verification code', '验证码不正确') : ''"
              />
            </div>

            <YRate
              v-else-if="current.slug === 'rate'"
              v-model="rateState.value"
              :size="rateState.size"
              :allow-clear="rateState.allowClear"
              :readonly="rateState.readonly"
              :disabled="rateState.disabled"
              :texts="rateTexts"
            />

            <div v-else-if="current.slug === 'file-drop'" class="stage-box stage-wide">
              <YFileDrop
                v-model="fileState.files"
                :multiple="fileState.multiple"
                :max-size="5"
                :disabled="fileState.disabled"
                :label="t('Click or drop files here', '点击或拖拽文件到此处')"
                :hint="t('Max 5 MB per file', '单文件不超过 5 MB')"
                @reject="onFileReject"
              />
            </div>

            <div v-else-if="current.slug === 'descriptions'" class="stage-box stage-wide">
              <YDescriptions
                :title="t('Package info', '包信息')"
                :items="descItems"
                :columns="Number(descState.columns)"
                :bordered="descState.bordered"
              >
                <template #value-ver="{ value }">
                  <YBadge tone="info" size="sm">{{ value }}</YBadge>
                </template>
              </YDescriptions>
            </div>

            <div v-else-if="current.slug === 'timeline'" class="stage-box">
              <YTimeline :items="timelineItems" />
            </div>

            <YPopover
              v-else-if="current.slug === 'popover'"
              :title="popoverState.title"
              :placement="popoverState.placement"
            >
              <YButton variant="outline">{{ t('Open popover', '打开气泡卡片') }}</YButton>
              <template #content="{ close }">
                <p style="margin-bottom: 10px;">
                  {{ t('Flips automatically near viewport edges.', '靠近视口边缘时自动翻转位置。') }}
                </p>
                <YButton size="sm" @click="close">{{ t('Close', '关闭') }}</YButton>
              </template>
            </YPopover>

            <YDropdown
              v-else-if="current.slug === 'dropdown'"
              :items="dropdownItems"
              :placement="dropdownState.placement"
              @select="onDropdownSelect"
            >
              <YButton variant="outline">{{ t('Actions', '操作菜单') }}</YButton>
            </YDropdown>

            <div v-else-if="current.slug === 'app-shell'" class="stage-layout">
              <YAppShell
                brand="JINYIA Docs"
                logo="/mark.png"
                :nav="shellNav"
                :sidebar="shellState.withSidebar ? shellSidebar : []"
                :show-theme-toggle="shellState.showThemeToggle"
                contained
              >
                <div class="layout-demo-body">
                  <strong>{{ t('Main content area', '页面主内容区') }}</strong>
                  <p>{{ t('Responsive header, optional sidebar, and footer.', '响应式顶栏、可选侧边栏与页脚。') }}</p>
                </div>
                <template #footer>{{ t('MIT Licensed', 'MIT 协议') }}</template>
              </YAppShell>
            </div>

            <div v-else-if="current.slug === 'docs-layout'" class="stage-layout">
              <YDocsLayout
                :sidebar="shellSidebar"
                :toc="docsToc"
                active-toc-id="overview"
                :prev="{ label: t('Intro', '简介') }"
                :next="{ label: t('Config', '配置') }"
                :filterable="docsState.filterable"
                contained
              >
                <template #header><strong>{{ t('Getting Started', '开始使用') }}</strong></template>
                <p>{{ t('Three-column docs layout with filterable sidebar, TOC, and pager.', '三栏文档布局，含筛选框、右侧目录和上下篇翻页。') }}</p>
              </YDocsLayout>
            </div>

            <div v-else-if="current.slug === 'admin-layout'" class="stage-layout">
              <YAdminLayout
                v-model:collapsed="adminState.collapsed"
                brand="JINYIA"
                logo="/mark.png"
                :title="t('Overview', '概览')"
                :nav-groups="adminGroups"
                contained
                @select="(item) => { adminState.activeKey = item.key }"
              >
                <template #header-right>
                  <YBadge tone="info" size="sm">v0.6</YBadge>
                </template>
                <div class="admin-demo-grid">
                  <YStat :label="t('Users', '用户')" value="12,480" delta="+8.2%" delta-tone="up" />
                  <YStat :label="t('Orders', '订单')" value="1,240" delta="+3.1%" delta-tone="up" tone="success" />
                </div>
              </YAdminLayout>
            </div>

            <div v-else-if="current.slug === 'date-picker'" style="width: 100%; max-width: 280px;">
              <YDatePicker
                v-model="dateState.value"
                :label="t('Release date', '发布日期')"
                :size="dateState.size"
                :clearable="dateState.clearable"
              />
            </div>

            <div v-else-if="current.slug === 'tree'" style="width: 100%; max-width: 340px;">
              <YTree
                v-model="treeState.selected"
                :nodes="treeNodes"
                :default-expanded-ids="['docs', 'components']"
              />
            </div>

            <div v-else-if="current.slug === 'command-palette'" class="stage-row">
              <YButton size="sm" @click="cmdOpen = true">
                {{ t('Open Command Palette (Ctrl/Cmd + K)', '打开命令面板 (Ctrl/Cmd + K)') }}
              </YButton>
              <YCommandPalette v-model="cmdOpen" :groups="cmdGroups" :shortcut="false" @select="onCmdSelect" />
            </div>

            <div v-else-if="current.slug === 'back-top'" class="stage-row">
              <YBackTop contained label="Top" @click="pushToast({ title: t('Scrolled to top', '回到顶部'), tone: 'info', duration: 1800 })" />
            </div>

            <div v-else-if="current.slug === 'locale-switch'" class="stage-row">
              <YLocaleSwitch v-model="demoLocale" size="sm" />
              <YLocaleSwitch v-model="demoLocale" size="md" />
              <span class="ex-hint">{{ demoLocale }}</span>
            </div>

            <div v-else-if="current.slug === 'scrollbar'" style="width: 100%; max-width: 420px; border: 1px solid var(--border); border-radius: 14px; background: var(--surface);">
              <YScrollbar height="180px" :always="scrollbarAlways">
                <div style="display: flex; flex-direction: column; gap: 10px; padding: 14px 18px;">
                  <p v-for="n in 10" :key="n" style="margin: 0; color: var(--text-2); font-size: 13.5px;">
                    {{ t(`Scrollable row #${n} — drag thumb or click track.`, `第 ${n} 行示例内容，可拖动滑块或点击轨道。`) }}
                  </p>
                </div>
              </YScrollbar>
            </div>

            <div v-else-if="current.slug === 'color-picker'" class="stage-row">
              <YColorPicker v-model="colorVal" :label="t('Accent color', '主题色')" />
            </div>

            <div v-else-if="current.slug === 'carousel'" style="width: 100%; max-width: 520px;">
              <YCarousel v-model="carouselIdx" :items="carouselItems" height="190px" />
            </div>

            <div v-else-if="current.slug === 'code-block'" style="width: 100%; max-width: 520px;">
              <YCodeBlock filename="main.js" :code="codeSample" :show-line-numbers="codeLineNums" />
            </div>

            <div v-else-if="current.slug === 'time-picker'" style="width: 100%; max-width: 240px;">
              <YTimePicker v-model="timeVal" :label="t('Time', '时间')" clearable />
            </div>

            <div v-else-if="current.slug === 'slider'" style="width: 100%; max-width: 340px;">
              <YSlider v-model="sliderVal" :min="0" :max="100" :label="t('Volume', '音量')" />
            </div>

            <div v-else-if="current.slug === 'tag-input'" style="width: 100%; max-width: 360px;">
              <YTagInput v-model="tagInputVal" :label="t('Keywords', '关键词')" :max="6" />
            </div>

            <div v-else-if="current.slug === 'image'" class="stage-row">
              <YImage src="/mark.png" alt="JINYIA UI" width="112px" height="112px" fit="contain" previewable />
            </div>

            <div v-else-if="current.slug === 'result'" style="width: 100%;">
              <YResult tone="success" :title="t('Published', '发布成功')" :description="t('All checks passed.', '所有检查已通过。')">
                <template #action>
                  <YButton size="sm">{{ t('Done', '完成') }}</YButton>
                </template>
              </YResult>
            </div>

            <div v-else-if="current.slug === 'line-chart'" style="width: 100%;">
              <YLineChart :labels="demoChartLabels" :series="demoLineSeries" :height="220" smooth area />
            </div>

            <div v-else-if="current.slug === 'bar-chart'" style="width: 100%; display: flex; flex-direction: column; gap: 12px;">
              <YTabs v-model="demoBarDir" :items="demoBarDirOpts" label="Bar direction" />
              <YBarChart :items="demoBarItems" :direction="demoBarDir" :height="200" clickable @select="(item) => pushToast({ title: item.label, message: String(item.value), tone: 'info', duration: 1800 })" />
            </div>

            <div v-else-if="current.slug === 'gantt'" style="width: 100%;">
              <YGantt :tasks="demoGanttTasks" today="2026-12-20" @select="(task) => pushToast({ title: task.title, message: `${task.rangeLabel} · ${task.progress}%`, tone: 'info', duration: 2000 })" />
            </div>

            <div v-else-if="current.slug === 'donut-chart'" style="width: 100%; max-width: 280px;">
              <YDonutChart :items="demoDonutItems" :center-label="t('Components', '组件数')" :center-value="64" />
            </div>

            <div v-else-if="current.slug === 'segmented'">
              <YSegmented v-model="demoSegmented" :options="demoSegmentedOpts" label="Period" />
            </div>

            <div v-else-if="current.slug === 'transfer'" style="width: 100%;">
              <YTransfer v-model="demoTransferVal" :items="demoTransferItems" :titles="[t('Available', '可选'), t('Selected', '已选')]" filterable />
            </div>

            <div v-else-if="current.slug === 'cascader'" style="width: 100%; max-width: 300px;">
              <YCascader v-model="demoCascaderVal" :options="demoCascaderOpts" :label="t('Region', '地区')" clearable />
            </div>

            <div v-else-if="current.slug === 'calendar'" style="width: 100%;">
              <YCalendar v-model="demoCalDate" :events="demoCalEvents" :locale="locale" />
            </div>

            <div v-else-if="current.slug === 'radar-chart'" style="width: 100%;">
              <YRadarChart :indicators="demoRadarIndicators" :series="demoRadarSeries" :size="260" />
            </div>

            <div v-else-if="current.slug === 'watermark'" style="width: 100%;">
              <YWatermark text="JINYIA UI">
                <div style="padding: 44px 24px; background: var(--surface); border: 1px solid var(--border); border-radius: 12px; color: var(--text-2); font-size: 13.5px;">
                  {{ t('Canvas-tiled watermark automatically adapts to light and dark themes.', '原生 Canvas 平铺水印，自动适配浅色与深色模式。') }}
                </div>
              </YWatermark>
            </div>

            <div v-else-if="current.slug === 'context-menu'" style="width: 100%; max-width: 360px;">
              <YContextMenu :items="ctxItems" @select="(item) => pushToast({ title: item.label, tone: item.danger ? 'warning' : 'info', duration: 1800 })">
                <div style="padding: 36px 20px; text-align: center; color: var(--text-2); background: var(--surface); border: 1px dashed var(--border-strong); border-radius: 14px; font-size: 13.5px;">
                  {{ t('Right-click inside this box', '在此区域点击鼠标右键') }}
                </div>
              </YContextMenu>
            </div>
          </div>

          <div class="playground__controls">
            <template v-if="current.slug === 'button'">
              <YSelect v-model="btn.variant" label="variant" size="sm" :options="variantOptions" />
              <YSelect v-model="btn.size" label="size" size="sm" :options="size3" />
              <YInput v-model="btn.label" :label="t('Label', '文案')" size="sm" :maxlength="14" />
              <div class="ctrl-checks">
                <YSwitch v-model="btn.loading" label="loading" show-label size="sm" />
                <YSwitch v-model="btn.disabled" label="disabled" show-label size="sm" />
                <YSwitch v-model="btn.block" label="block" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'tabs'">
              <div class="ctrl-checks">
                <YSwitch v-model="tabsState.showMeta" :label="t('Show count', '显示数字')" show-label size="sm" />
                <YSwitch v-model="tabsState.hasDisabled" :label="t('Disabled item', '含禁用项')" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'badge'">
              <YSelect v-model="badgeState.tone" label="tone" size="sm" :options="badgeTones" />
              <YSelect v-model="badgeState.size" label="size" size="sm" :options="size2" />
              <YInput v-model="badgeState.label" :label="t('Label', '文案')" size="sm" :maxlength="14" />
            </template>

            <template v-else-if="current.slug === 'tag'">
              <YSelect v-model="tagState.tone" label="tone" size="sm" :options="tones5" />
              <YSelect v-model="tagState.size" label="size" size="sm" :options="size2" />
              <div class="ctrl-checks">
                <YSwitch v-model="tagState.closable" label="closable" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'avatar'">
              <YInput v-model="avatarState.name" label="name" size="sm" :maxlength="20" />
              <YSelect v-model="avatarState.size" label="size" size="sm" :options="size3" />
              <YSelect v-model="avatarState.shape" label="shape" size="sm" :options="shapes" />
            </template>

            <template v-else-if="current.slug === 'input'">
              <YSelect v-model="inputState.size" label="size" size="sm" :options="size2" />
              <div class="ctrl-checks">
                <YSwitch v-model="inputState.clearable" label="clearable" show-label size="sm" />
                <YSwitch v-model="inputState.showCount" label="showCount" show-label size="sm" />
                <YSwitch v-model="inputState.disabled" label="disabled" show-label size="sm" />
                <YSwitch v-model="inputState.hasError" label="error" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'textarea'">
              <YSelect v-model="textareaState.rows" label="rows" size="sm" :options="[{ value: 2, label: '2' }, { value: 3, label: '3' }, { value: 5, label: '5' }]" />
              <div class="ctrl-checks">
                <YSwitch v-model="textareaState.showCount" label="showCount" show-label size="sm" />
                <YSwitch v-model="textareaState.disabled" label="disabled" show-label size="sm" />
                <YSwitch v-model="textareaState.hasError" label="error" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'select'">
              <YSelect v-model="selectState.size" label="size" size="sm" :options="size2" />
              <div class="ctrl-checks">
                <YSwitch v-model="selectState.disabled" label="disabled" show-label size="sm" />
                <YSwitch v-model="selectState.hasError" label="error" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'switch'">
              <YSelect v-model="switchState.size" label="size" size="sm" :options="size2" />
              <div class="ctrl-checks">
                <YSwitch v-model="switchState.showLabel" label="showLabel" show-label size="sm" />
                <YSwitch v-model="switchState.disabled" label="disabled" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'checkbox'">
              <div class="ctrl-checks">
                <YSwitch v-model="checkboxState.withDesc" :label="t('Description', '显示说明')" show-label size="sm" />
                <YSwitch v-model="checkboxState.disabled" label="disabled" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'radio'">
              <YSelect v-model="radioState.direction" label="direction" size="sm" :options="dirs" />
              <div class="ctrl-checks">
                <YSwitch v-model="radioState.disabled" label="disabled" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'progress'">
              <YSelect v-model="progressState.variant" label="variant" size="sm" :options="opt(['bar', 'ring'])" />
              <YSelect v-model="progressState.tone" label="tone" size="sm" :options="progressTones" />
              <div class="ctrl-checks">
                <YButton variant="outline" size="sm" @click="progressState.value = Math.max(0, progressState.value - 15)">−15%</YButton>
                <YButton variant="outline" size="sm" @click="progressState.value = Math.min(100, progressState.value + 15)">+15%</YButton>
                <YSwitch v-model="progressState.showValue" label="showValue" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'alert'">
              <YSelect v-model="alertState.tone" label="tone" size="sm" :options="tones5" />
              <div class="ctrl-checks">
                <YSwitch v-model="alertState.withTitle" label="title" show-label size="sm" />
                <YSwitch v-model="alertState.compact" label="compact" show-label size="sm" />
                <YSwitch v-model="alertState.closable" label="closable" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'card'">
              <YSelect v-model="cardState.padding" label="padding" size="sm" :options="size3" />
              <div class="ctrl-checks">
                <YSwitch v-model="cardState.hoverable" label="hoverable" show-label size="sm" />
                <YSwitch v-model="cardState.withFooter" :label="t('Footer', '底部栏')" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'accordion'">
              <div class="ctrl-checks">
                <YSwitch :model-value="accordionState.multiple" label="multiple" show-label size="sm" @update:model-value="(v) => { accordionState.multiple = v; accordionState.value = v ? ['a'] : 'a' }" />
              </div>
            </template>

            <template v-else-if="current.slug === 'empty'">
              <div class="ctrl-checks">
                <YSwitch v-model="emptyState.compact" label="compact" show-label size="sm" />
                <YSwitch v-model="emptyState.withAction" :label="t('Action', '带按钮')" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'dialog'">
              <YSelect v-model="dialogState.size" label="size" size="sm" :options="size3" />
              <div class="ctrl-checks">
                <YSwitch v-model="dialogState.showClose" label="showClose" show-label size="sm" />
                <YSwitch v-model="dialogState.closeOnOverlay" :label="t('Overlay close', '点遮罩关闭')" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'toast'">
              <YSelect v-model="toastState.tone" label="tone" size="sm" :options="['ink', 'info', 'success', 'warning', 'danger'].map((v) => ({ value: v, label: v }))" />
              <YSelect v-model="toastState.duration" label="duration" size="sm" :options="[{ value: 2400, label: '2400ms' }, { value: 4200, label: '4200ms' }, { value: 0, label: t('Stay open', '不自动关') }]" />
            </template>

            <template v-else-if="current.slug === 'divider'">
              <YSelect v-model="dividerState.direction" label="direction" size="sm" :options="dirs" />
              <YSelect v-if="dividerState.direction === 'horizontal'" v-model="dividerState.align" label="align" size="sm" :options="align3" />
              <YInput v-if="dividerState.direction === 'horizontal'" v-model="dividerState.label" label="label" size="sm" :maxlength="16" />
              <div class="ctrl-checks">
                <YSwitch v-model="dividerState.dashed" label="dashed" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'input-number'">
              <YSelect v-model="numState.size" label="size" size="sm" :options="size2" />
              <YSelect v-model="numState.step" label="step" size="sm" :options="[{ value: 1, label: '1' }, { value: 50, label: '50' }, { value: 100, label: '100' }]" />
              <YInput v-model="numState.prefix" label="prefix" size="sm" :maxlength="4" />
              <YInput v-model="numState.suffix" label="suffix" size="sm" :maxlength="6" />
              <div class="ctrl-checks">
                <YSwitch v-model="numState.disabled" label="disabled" show-label size="sm" />
                <YSwitch v-model="numState.hasError" label="error" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'stat'">
              <YSelect v-model="statState.tone" label="tone" size="sm" :options="statTones" />
              <YSelect v-model="statState.deltaTone" label="deltaTone" size="sm" :options="deltaTones" />
              <YInput v-model="statState.delta" label="delta" size="sm" :maxlength="12" />
            </template>

            <template v-else-if="current.slug === 'skeleton'">
              <YSelect v-model="skeletonState.variant" label="variant" size="sm" :options="skeletonVariants" />
              <YSelect v-if="skeletonState.variant === 'text'" v-model="skeletonState.lines" label="lines" size="sm" :options="[{ value: 1, label: '1' }, { value: 2, label: '2' }, { value: 3, label: '3' }, { value: 5, label: '5' }]" />
              <div class="ctrl-checks">
                <YSwitch v-model="skeletonState.animated" label="animated" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'table'">
              <div class="ctrl-checks">
                <YSwitch v-model="tableState.striped" label="striped" show-label size="sm" />
                <YSwitch v-model="tableState.compact" label="compact" show-label size="sm" />
                <YSwitch v-model="tableState.empty" :label="t('Empty state', '空数据')" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'breadcrumb'">
              <YSelect v-model="crumbState.separator" label="separator" size="sm" :options="opt(['/', '›', '>', '·'])" />
            </template>

            <template v-else-if="current.slug === 'pagination'">
              <YSelect v-model="paginationState.total" label="total" size="sm" :options="[{ value: 50, label: '50' }, { value: 120, label: '120' }, { value: 240, label: '240' }]" />
              <YSelect v-model="paginationState.siblingCount" label="siblingCount" size="sm" :options="[{ value: 0, label: '0' }, { value: 1, label: '1' }, { value: 2, label: '2' }]" />
              <div class="ctrl-checks">
                <YSwitch v-model="paginationState.disabled" label="disabled" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'steps'">
              <YSelect v-model="stepsState.direction" label="direction" size="sm" :options="dirs" />
              <div class="ctrl-checks">
                <YButton variant="outline" size="sm" @click="stepsState.current = Math.max(1, stepsState.current - 1)">{{ t('Prev', '上一步') }}</YButton>
                <YButton variant="outline" size="sm" @click="stepsState.current = Math.min(stepsItems.length + 1, stepsState.current + 1)">{{ t('Next', '下一步') }}</YButton>
                <YSwitch v-model="stepsState.clickable" label="clickable" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'drawer'">
              <YSelect v-model="drawerState.side" label="side" size="sm" :options="sides" />
              <YSelect v-model="drawerState.size" label="size" size="sm" :options="size3" />
              <div class="ctrl-checks">
                <YSwitch v-model="drawerState.showClose" label="showClose" show-label size="sm" />
                <YSwitch v-model="drawerState.closeOnOverlay" :label="t('Overlay close', '点遮罩关闭')" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'tooltip'">
              <YSelect v-model="tooltipState.placement" label="placement" size="sm" :options="placements" />
              <YInput v-model="tooltipState.text" label="text" size="sm" :maxlength="32" />
              <div class="ctrl-checks">
                <YSwitch v-model="tooltipState.disabled" label="disabled" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'kbd'">
              <YSelect v-model="kbdState.size" label="size" size="sm" :options="size2" />
            </template>

            <template v-else-if="current.slug === 'pin-input'">
              <YSelect v-model="pinState.length" label="length" size="sm" :options="[{ value: 4, label: '4' }, { value: 6, label: '6' }]" />
              <div class="ctrl-checks">
                <YSwitch v-model="pinState.mask" label="mask" show-label size="sm" />
                <YSwitch v-model="pinState.hasError" label="error" show-label size="sm" />
                <YSwitch v-model="pinState.disabled" label="disabled" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'rate'">
              <YSelect v-model="rateState.size" label="size" size="sm" :options="size3" />
              <div class="ctrl-checks">
                <YSwitch v-model="rateState.allowClear" label="allowClear" show-label size="sm" />
                <YSwitch v-model="rateState.readonly" label="readonly" show-label size="sm" />
                <YSwitch v-model="rateState.disabled" label="disabled" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'file-drop'">
              <div class="ctrl-checks">
                <YSwitch v-model="fileState.multiple" label="multiple" show-label size="sm" />
                <YSwitch v-model="fileState.disabled" label="disabled" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'descriptions'">
              <YSelect v-model="descState.columns" label="columns" size="sm" :options="[{ value: 1, label: '1' }, { value: 2, label: '2' }, { value: 3, label: '3' }]" />
              <div class="ctrl-checks">
                <YSwitch v-model="descState.bordered" label="bordered" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'popover'">
              <YSelect v-model="popoverState.placement" label="placement" size="sm" :options="placements" />
              <YInput v-model="popoverState.title" label="title" size="sm" :maxlength="24" />
            </template>

            <template v-else-if="current.slug === 'dropdown'">
              <YSelect v-model="dropdownState.placement" label="placement" size="sm" :options="dropdownPlacements" />
            </template>

            <template v-else-if="current.slug === 'app-shell'">
              <div class="ctrl-checks">
                <YSwitch v-model="shellState.withSidebar" :label="t('Sidebar', '侧边栏')" show-label size="sm" />
                <YSwitch v-model="shellState.showThemeToggle" :label="t('Theme toggle', '主题切换')" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'docs-layout'">
              <div class="ctrl-checks">
                <YSwitch v-model="docsState.filterable" label="filterable" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'admin-layout'">
              <div class="ctrl-checks">
                <YSwitch v-model="adminState.collapsed" label="collapsed" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'date-picker'">
              <YSelect v-model="dateState.size" label="size" size="sm" :options="size2" />
              <div class="ctrl-checks">
                <YSwitch v-model="dateState.clearable" label="clearable" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'scrollbar'">
              <div class="ctrl-checks">
                <YSwitch v-model="scrollbarAlways" label="always" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'code-block'">
              <div class="ctrl-checks">
                <YSwitch v-model="codeLineNums" label="showLineNumbers" show-label size="sm" />
              </div>
            </template>
          </div>

          <div class="playground__code">
            <div class="code-box playground__code-box">
              <pre><code v-html="highlightCode(liveCode)"></code></pre>
              <YButton class="code-box__copy" variant="outline" size="sm" @click="copyCode(liveCode)">
                {{ t('Copy', '复制') }}
              </YButton>
            </div>
          </div>
        </div>
      </section>

      <!-- Multi-scenario examples -->
      <section id="sec-examples" class="docs-section">
        <div class="sec-head-row">
          <h2 class="docs-h2">{{ t('Examples', '常见用法') }}</h2>
          <YButton variant="quiet" size="sm" @click="showExampleCode = !showExampleCode">
            {{ showExampleCode ? t('Hide code', '收起代码') : t('Show code', '查看代码') }}
          </YButton>
        </div>

        <div class="card ex-card" :class="{ 'has-code': showExampleCode }">
          <div class="ex-stage">
            <template v-if="current.slug === 'button'">
              <div class="ex-stack">
                <div class="stage-row">
                  <YButton>Primary</YButton>
                  <YButton variant="outline">Outline</YButton>
                  <YButton variant="paper">Paper</YButton>
                  <YButton variant="danger">Danger</YButton>
                  <YButton variant="quiet">Quiet</YButton>
                </div>
                <div class="stage-row">
                  <YButton size="sm">Small</YButton>
                  <YButton size="md">Medium</YButton>
                  <YButton size="lg">Large</YButton>
                  <YButton loading>Loading</YButton>
                  <YButton disabled>Disabled</YButton>
                </div>
              </div>
            </template>

            <template v-else-if="current.slug === 'badge'">
              <div class="stage-row">
                <YBadge tone="indigo">Info</YBadge>
                <YBadge tone="moss">Success</YBadge>
                <YBadge tone="ochre">Warning</YBadge>
                <YBadge tone="cinnabar">Danger</YBadge>
                <YBadge tone="ink">Neutral</YBadge>
              </div>
            </template>

            <template v-else-if="current.slug === 'tag'">
              <div class="stage-row">
                <YTag tone="info">Vue 3</YTag>
                <YTag tone="success">Ready</YTag>
                <YTag tone="warning">Draft</YTag>
                <YTag tone="danger">Blocked</YTag>
                <YTag tone="neutral">Archive</YTag>
              </div>
            </template>

            <template v-else-if="current.slug === 'avatar'">
              <div class="stage-row">
                <YAvatar name="Jinyia UI" size="sm" />
                <YAvatar name="Alex Chen" size="md" />
                <YAvatar name="Nina Wu" size="lg" />
                <YAvatar name="Sam Li" size="md" shape="rounded" />
                <YAvatar name="Kai Zhou" size="lg" shape="rounded" />
              </div>
            </template>

            <template v-else-if="current.slug === 'progress'">
              <div class="ex-progress-grid">
                <div class="ex-sliders">
                  <YProgress v-model:value="exProgress.a" tone="accent" label="Accent" />
                  <YProgress v-model:value="exProgress.b" tone="success" label="Success" />
                  <YProgress v-model:value="exProgress.c" tone="warning" label="Warning" />
                  <YProgress v-model:value="exProgress.d" tone="danger" label="Danger" />
                </div>
                <div class="stage-row">
                  <YProgress variant="ring" :value="exProgress.a" :size="68" />
                  <YProgress variant="ring" :value="exProgress.b" tone="success" sublabel="OK" :size="86" />
                </div>
              </div>
            </template>

            <template v-else-if="current.slug === 'alert'">
              <div class="ex-alerts">
                <YAlert tone="info" compact>{{ t('Info: New version is available.', '信息：有新版本可用。') }}</YAlert>
                <YAlert tone="success" compact>{{ t('Success: Settings have been saved.', '成功：设置已保存。') }}</YAlert>
                <YAlert tone="warning" compact>{{ t('Warning: Check your token expiry.', '提醒：请留意令牌过期时间。') }}</YAlert>
                <YAlert tone="danger" compact>{{ t('Error: Request failed. Try again.', '错误：请求失败，请重试。') }}</YAlert>
              </div>
            </template>

            <template v-else-if="current.slug === 'card'">
              <div class="ex-cards">
                <YCard title="Starter" subtitle="$0 / month" padding="sm" hoverable>
                  <p>{{ t('Basic component setup.', '基础组件配置') }}</p>
                </YCard>
                <YCard title="Team" subtitle="$19 / month" padding="sm" hoverable>
                  <template #extra><YBadge tone="info" size="sm">Popular</YBadge></template>
                  <p>{{ t('Shared team theme setup.', '团队共享主题配置') }}</p>
                </YCard>
              </div>
            </template>

            <template v-else-if="current.slug === 'radio'">
              <YRadioGroup v-model="exRadio" :label="t('Billing cycle', '计费周期')" direction="horizontal" :options="exRadioOptions" />
            </template>

            <template v-else-if="current.slug === 'switch'">
              <div class="ex-switches">
                <YSwitch :model-value="true" label="On (md)" show-label />
                <YSwitch :model-value="false" label="Off (md)" show-label />
                <YSwitch :model-value="true" size="sm" label="On (sm)" show-label />
                <YSwitch :model-value="false" disabled label="Disabled" show-label />
              </div>
            </template>

            <template v-else-if="current.slug === 'divider'">
              <div class="ex-stack" style="align-items: stretch;">
                <YDivider :label="t('Section A', '分组 A')" align="left" />
                <YDivider label="OR" />
                <YDivider dashed />
              </div>
            </template>

            <template v-else-if="current.slug === 'input-number'">
              <div class="ex-cards">
                <YInputNumber v-model="numState.value" :label="t('Budget', '预算')" prefix="$" :min="0" :max="5000" :step="100" />
                <YInputNumber :model-value="4" :label="t('Quantity', '数量')" suffix="pcs" size="sm" :min="1" :max="20" />
              </div>
            </template>

            <template v-else-if="current.slug === 'stat'">
              <div class="ex-stats">
                <YStat :label="t('Monthly users', '月活用户')" value="12,480" delta="+14.2%" delta-tone="up" tone="accent" />
                <YStat :label="t('Uptime', '可用率')" value="99.98%" delta="Stable" tone="success" />
                <YStat :label="t('Open issues', '待处理')" value="4" delta="-3" delta-tone="down" tone="warning" />
              </div>
            </template>

            <template v-else-if="current.slug === 'skeleton'">
              <div class="ex-skel">
                <YSkeleton variant="circle" width="44px" height="44px" />
                <div style="flex: 1 1 auto;">
                  <YSkeleton :lines="2" />
                </div>
              </div>
            </template>

            <template v-else-if="current.slug === 'table'">
              <YTable :columns="tableColumns" :rows="tableRows" striped>
                <template #cell-status="{ value }">
                  <YBadge tone="success" size="sm">{{ value }}</YBadge>
                </template>
              </YTable>
            </template>

            <template v-else-if="current.slug === 'breadcrumb'">
              <div class="ex-stack" style="align-items: flex-start;">
                <YBreadcrumb :items="crumbItems" separator="/" @select="onCrumbSelect" />
                <YBreadcrumb :items="crumbItems" separator="›" @select="onCrumbSelect" />
              </div>
            </template>

            <template v-else-if="current.slug === 'pagination'">
              <div class="ex-stack">
                <YPagination v-model="paginationState.page" :total="120" :page-size="10" />
                <YPagination :model-value="2" :total="40" :page-size="10" />
              </div>
            </template>

            <template v-else-if="current.slug === 'steps'">
              <YSteps :current="2" :items="stepsItems" direction="vertical" />
            </template>

            <template v-else-if="current.slug === 'drawer'">
              <div class="stage-row">
                <YButton variant="outline" @click="drawerState.side = 'left'; drawerState.open = true">{{ t('Left drawer', '左侧抽屉') }}</YButton>
                <YButton @click="drawerState.side = 'right'; drawerState.open = true">{{ t('Right drawer', '右侧抽屉') }}</YButton>
              </div>
            </template>

            <template v-else-if="current.slug === 'tooltip'">
              <div class="stage-row">
                <YTooltip text="Top tooltip" placement="top"><YButton variant="outline" size="sm">Top</YButton></YTooltip>
                <YTooltip text="Bottom tooltip" placement="bottom"><YButton variant="outline" size="sm">Bottom</YButton></YTooltip>
                <YTooltip text="Left tooltip" placement="left"><YButton variant="outline" size="sm">Left</YButton></YTooltip>
                <YTooltip text="Right tooltip" placement="right"><YButton variant="outline" size="sm">Right</YButton></YTooltip>
              </div>
            </template>

            <template v-else-if="current.slug === 'kbd'">
              <div class="stage-row">
                <YKbd>Enter</YKbd>
                <YKbd>Esc</YKbd>
                <YKbd size="sm">Tab</YKbd>
                <YKbd size="sm">⌘K</YKbd>
              </div>
            </template>

            <template v-else-if="current.slug === 'pin-input'">
              <YPinInput :model-value="'1234'" :length="4" :label="t('4-digit PIN', '4 位验证码')" />
            </template>

            <template v-else-if="current.slug === 'rate'">
              <div class="ex-stack" style="align-items: flex-start;">
                <YRate :model-value="3" size="sm" readonly />
                <YRate v-model="rateState.value" size="md" :texts="rateTexts" />
                <YRate :model-value="5" size="lg" readonly />
              </div>
            </template>

            <template v-else-if="current.slug === 'file-drop'">
              <YFileDrop
                v-model="fileState.files"
                accept="image/*"
                :max-size="5"
                :label="t('Upload images', '上传图片')"
                :hint="t('PNG or JPG up to 5 MB', '支持 PNG 或 JPG，上限 5 MB')"
              />
            </template>

            <template v-else-if="current.slug === 'descriptions'">
              <YDescriptions :title="t('Package info', '包信息')" :items="descItems" :columns="2" bordered />
            </template>

            <template v-else-if="current.slug === 'timeline'">
              <YTimeline :items="timelineItems" />
            </template>

            <template v-else-if="current.slug === 'popover'">
              <div class="stage-row">
                <YPopover :title="t('Top popover', '上方气泡')" placement="top">
                  <YButton variant="outline" size="sm">Top</YButton>
                  <template #content><p>{{ t('Content above trigger.', '上方弹出内容') }}</p></template>
                </YPopover>
                <YPopover :title="t('Bottom popover', '下方气泡')" placement="bottom">
                  <YButton variant="outline" size="sm">Bottom</YButton>
                  <template #content><p>{{ t('Content below trigger.', '下方弹出内容') }}</p></template>
                </YPopover>
              </div>
            </template>

            <template v-else-if="current.slug === 'dropdown'">
              <div class="stage-row">
                <YDropdown :items="dropdownItems" placement="bottom-start" @select="onDropdownSelect">
                  <YButton variant="outline" size="sm">Bottom start</YButton>
                </YDropdown>
                <YDropdown :items="dropdownItems" placement="bottom-end" @select="onDropdownSelect">
                  <YButton variant="outline" size="sm">Bottom end</YButton>
                </YDropdown>
              </div>
            </template>

            <template v-else>
              <div class="stage-row">
                <YBadge tone="info">{{ current.name }}</YBadge>
                <span class="ex-hint">{{ tr(current.summary) }}</span>
              </div>
            </template>
          </div>

          <div v-if="showExampleCode" class="ex-code">
            <div class="code-box playground__code-box">
              <pre><code v-html="highlightCode(exampleCode)"></code></pre>
              <YButton class="code-box__copy" variant="outline" size="sm" @click="copyCode(exampleCode)">
                {{ t('Copy', '复制') }}
              </YButton>
            </div>
          </div>
        </div>
      </section>

      <!-- API tables -->
      <section id="sec-api" class="docs-section">
        <h2 class="docs-h2">API</h2>

        <div id="sec-props" class="card api-card">
          <h3 class="api-card__title">Props</h3>
          <div class="api-scroll">
            <table class="api-table">
              <thead>
                <tr>
                  <th>{{ t('Prop', '属性') }}</th>
                  <th>{{ t('Type', '类型') }}</th>
                  <th>{{ t('Default', '默认值') }}</th>
                  <th>{{ t('Description', '说明') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="prop in current.props" :key="prop.name">
                  <td><code class="inline-code">{{ prop.name }}</code></td>
                  <td class="api-mono">{{ prop.type }}</td>
                  <td><code class="api-default">{{ prop.default }}</code></td>
                  <td>{{ tr(prop.desc) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div v-if="current.events.length" id="sec-events" class="card api-card">
          <h3 class="api-card__title">Events</h3>
          <div class="api-scroll">
            <table class="api-table">
              <thead>
                <tr>
                  <th>{{ t('Event', '事件') }}</th>
                  <th>{{ t('Payload', '参数') }}</th>
                  <th>{{ t('Description', '说明') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="ev in current.events" :key="ev.name">
                  <td><code class="inline-code">{{ ev.name }}</code></td>
                  <td class="api-mono">{{ ev.payload }}</td>
                  <td>{{ tr(ev.desc) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div v-if="current.slots.length" id="sec-slots" class="card api-card">
          <h3 class="api-card__title">Slots</h3>
          <div class="api-scroll">
            <table class="api-table">
              <thead>
                <tr>
                  <th>{{ t('Slot', '插槽') }}</th>
                  <th>{{ t('Description', '说明') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="sl in current.slots" :key="sl.name">
                  <td><code class="inline-code">{{ sl.name }}</code></td>
                  <td>{{ tr(sl.desc) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- Prev / Next -->
      <nav class="docs-pager" :aria-label="t('Component pagination', '组件切换')">
        <RouterLink v-if="prevComp" :to="`/components/${prevComp.slug}`" class="card pager-card">
          <span>{{ t('← Previous', '← 上一个') }}</span>
          <strong>{{ prevComp.name }} · {{ tr(prevComp.title) }}</strong>
        </RouterLink>
        <div v-else></div>

        <RouterLink v-if="nextComp" :to="`/components/${nextComp.slug}`" class="card pager-card pager-card--next">
          <span>{{ t('Next →', '下一个 →') }}</span>
          <strong>{{ nextComp.name }} · {{ tr(nextComp.title) }}</strong>
        </RouterLink>
      </nav>

      <EditOnGithub :href="editUrl" />
    </article>

    <!-- Right sticky TOC -->
    <aside class="docs-toc" :aria-label="t('On this page', '本页目录')">
      <p class="docs-toc__title">{{ t('On this page', '本页目录') }}</p>
      <ul class="docs-toc__list">
        <li><button type="button" :class="{ 'is-active': activeSection === 'sec-playground' }" @click="scrollToSection('sec-playground')">{{ t('Playground', '交互演示') }}</button></li>
        <li><button type="button" :class="{ 'is-active': activeSection === 'sec-examples' }" @click="scrollToSection('sec-examples')">{{ t('Examples', '常见用法') }}</button></li>
        <li><button type="button" :class="{ 'is-active': activeSection === 'sec-props' }" @click="scrollToSection('sec-props')">Props</button></li>
        <li v-if="current.events.length"><button type="button" :class="{ 'is-active': activeSection === 'sec-events' }" @click="scrollToSection('sec-events')">Events</button></li>
        <li v-if="current.slots.length"><button type="button" :class="{ 'is-active': activeSection === 'sec-slots' }" @click="scrollToSection('sec-slots')">Slots</button></li>
      </ul>

      <div class="docs-meta">
        <div><span>Export</span><code>{{ current.name }}</code></div>
        <div><span>Props</span><code>{{ current.props.length }}</code></div>
        <div><span>Events</span><code>{{ current.events.length }}</code></div>
      </div>

      <div class="docs-install">
        <p>{{ t('Install', '安装') }}</p>
        <button type="button" class="docs-install__btn" @click="copyInstall">
          <code>npm i @jinyia-ui/ui</code>
        </button>
      </div>
    </aside>

    <YDialog v-model="dialogState.open" :title="t('Preview dialog', '弹窗预览')" :size="dialogState.size" :show-close="dialogState.showClose" :close-on-overlay="dialogState.closeOnOverlay">
      <p class="dialog-copy">
        {{ t(`Width: ${dialogState.size}. Press Esc to close.`, `当前宽度：${dialogState.size}，按 Esc 关闭。`) }}
      </p>
      <template #footer>
        <YButton variant="quiet" @click="dialogState.open = false">{{ t('Cancel', '取消') }}</YButton>
        <YButton @click="dialogState.open = false">{{ t('Confirm', '确认') }}</YButton>
      </template>
    </YDialog>

    <YDrawer
      v-model="drawerState.open"
      :title="t('Quick settings', '快捷设置')"
      :eyebrow="drawerState.side === 'left' ? t('Navigation', '导航') : t('Panel', '面板')"
      :side="drawerState.side"
      :size="drawerState.size"
      :show-close="drawerState.showClose"
      :close-on-overlay="drawerState.closeOnOverlay"
    >
      <p class="dialog-copy">
        {{
          t(
            `Attached to the ${drawerState.side} edge (${drawerState.size}). Focus stays inside and Escape closes it.`,
            `贴在屏幕${drawerState.side === 'left' ? '左' : '右'}侧（${drawerState.size} 宽度）。焦点留在里面，按 Esc 即可关闭。`,
          )
        }}
      </p>
      <template #footer>
        <YButton variant="quiet" @click="drawerState.open = false">{{ t('Cancel', '取消') }}</YButton>
        <YButton @click="drawerState.open = false">{{ t('Save', '保存') }}</YButton>
      </template>
    </YDrawer>
  </div>
</template>

<style scoped>
/* 3-column modern Vue docs layout */
.docs-layout {
  display: grid;
  grid-template-columns: 236px minmax(0, 1fr) 196px;
  gap: 32px;
  padding-top: 26px;
  padding-bottom: 32px;
  align-items: start;
}

.docs-mobile-bar {
  display: none;
}

/* Left sidebar */
.docs-sidebar {
  position: sticky;
  top: calc(var(--header-h) + 20px);
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-height: calc(100dvh - var(--header-h) - 40px);
  overflow-y: auto;
  padding-right: 16px;
  border-right: 1px solid var(--border);
}

.docs-sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.docs-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.docs-group__title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px 5px;
  color: var(--text-3);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.docs-group__title span {
  font-family: var(--font-mono);
  font-size: 10.5px;
  opacity: 0.7;
}

.docs-link {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 10px 7px 12px;
  color: var(--text-2);
  border-radius: 9px;
  font-size: 13px;
}

.docs-link span {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
}

.docs-link small {
  color: var(--text-3);
  font-size: 11px;
}

.docs-link:hover {
  color: var(--text);
  background: var(--surface-2);
}

.docs-link.is-active {
  color: var(--accent);
  background: var(--accent-soft);
}

.docs-link.is-active::before {
  content: "";
  position: absolute;
  top: 7px;
  bottom: 7px;
  left: 0;
  width: 2.5px;
  background: var(--accent);
  border-radius: 2px;
}

.docs-link.is-active small {
  color: var(--accent-ink);
}

/* Main content */
.docs-content {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.docs-header {
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border);
}

.docs-crumb {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--text-3);
  font-size: 12px;
}

.docs-crumb a:hover {
  color: var(--accent);
}

.docs-crumb strong {
  color: var(--accent-ink);
  font-weight: 650;
}

.docs-title {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 10px;
  color: var(--text);
  font-size: clamp(1.65rem, 2.6vw, 2.05rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.025em;
}

.docs-title span {
  color: var(--text-3);
  font-size: 0.66em;
  font-weight: 600;
}

.docs-summary {
  max-width: 66ch;
  margin-top: 8px;
  color: var(--text-2);
  font-size: 14px;
  line-height: 1.65;
}

.import-bar {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  max-width: 100%;
  margin-top: 16px;
  padding: 7px 8px 7px 12px;
  color: var(--text-2);
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 10px;
  cursor: pointer;
}

.import-bar:hover {
  border-color: var(--accent);
}

.import-bar code {
  overflow: hidden;
  font-family: var(--font-mono);
  font-size: 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.import-bar span {
  padding: 3px 8px;
  color: var(--accent-ink);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 6px;
  font-size: 11px;
  font-weight: 650;
}

.docs-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  scroll-margin-top: calc(var(--header-h) + 20px);
}

.sec-head-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
}

.docs-h2 {
  color: var(--text);
  font-size: 17.5px;
  font-weight: 760;
}

/* Playground toolbar */
.canvas-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
}

.mode-switch {
  display: inline-flex;
  padding: 3px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 9px;
}

.mode-switch button {
  padding: 4px 10px;
  color: var(--text-3);
  background: transparent;
  border: 0;
  border-radius: 6px;
  cursor: pointer;
  font-size: 11.5px;
  font-weight: 600;
}

.mode-switch button.is-active {
  color: var(--text);
  background: var(--surface);
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
}

.reset-btn {
  padding: 5px 10px;
  color: var(--text-2);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  cursor: pointer;
  font-size: 11.5px;
  font-weight: 600;
}

.reset-btn:hover {
  color: var(--accent);
  border-color: var(--accent);
}

/* Playground */
.playground {
  overflow: visible;
  padding: 0;
}

.playground__stage {
  display: grid;
  place-items: center;
  min-height: 196px;
  padding: 32px 24px;
  border-bottom: 1px solid var(--border);
  border-radius: 19px 19px 0 0;
}

.stage-clean {
  background: var(--surface);
}

.stage-dark {
  background: #0f141e;
}

.stage-box {
  width: min(100%, 420px);
}

.stage-wide {
  width: min(100%, 640px);
}

.stage-layout {
  width: 100%;
}

.layout-demo-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
  color: var(--text-2);
  font-size: 13px;
}

.admin-demo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.stage-center {
  display: grid;
  place-items: center;
}

.stage-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.playground__controls {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 14px 18px;
  padding: 16px 20px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

.playground__controls > :deep(.y-select),
.playground__controls > :deep(.y-input) {
  width: 148px;
}

.ctrl-checks {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 16px;
  min-height: 38px;
}

.playground__code,
.ex-code {
  padding: 12px 18px;
  background: var(--surface-2);
  border-radius: 0 0 19px 19px;
}

.playground__code-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 0;
  overflow: visible;
  border: 0;
  border-radius: 0;
  background: transparent;
}

.playground__code-box pre {
  padding-right: 0;
  flex: 1 1 auto;
  min-width: 0;
  overflow-x: auto;
}

.playground__code-box :deep(.code-box__copy) {
  position: static;
  flex: none;
  background: var(--surface);
  border: 1px solid var(--border-strong);
}

.playground__code-box :deep(.code-box__copy:hover:not(:disabled)) {
  border-color: var(--accent);
  color: var(--accent);
}

/* Examples card */
.ex-card {
  overflow: visible;
  padding: 0;
}

.ex-stage {
  padding: 24px 22px;
  border-radius: 19px;
}

.ex-card.has-code .ex-stage {
  border-radius: 19px 19px 0 0;
}

.ex-code {
  border-top: 1px solid var(--border);
}

.ex-stack {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.ex-progress-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) auto;
  gap: 24px;
  align-items: center;
}

.ex-sliders {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ex-alerts {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ex-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.ex-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.ex-skel {
  display: flex;
  align-items: center;
  gap: 14px;
  max-width: 420px;
}

.ex-switches {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px 22px;
}

.ex-hint {
  color: var(--text-2);
  font-size: 13px;
}

/* API tables */
.api-card {
  padding: 18px 20px 8px;
  scroll-margin-top: calc(var(--header-h) + 20px);
}

.api-card__title {
  margin-bottom: 10px;
  color: var(--text);
  font-size: 14px;
  font-weight: 720;
}

.api-scroll {
  overflow-x: auto;
}

.api-table {
  width: 100%;
  min-width: 520px;
  border-collapse: collapse;
  text-align: left;
  font-size: 12.5px;
}

.api-table th {
  padding: 9px 10px;
  color: var(--text-3);
  border-bottom: 1px solid var(--border);
  font-size: 11.5px;
  font-weight: 650;
  white-space: nowrap;
}

.api-table td {
  padding: 11px 10px;
  color: var(--text-2);
  border-bottom: 1px solid var(--hairline);
  vertical-align: top;
  line-height: 1.55;
}

.api-table tbody tr:last-child td {
  border-bottom: 0;
}

.api-table th:first-child,
.api-table td:first-child {
  padding-left: 0;
}

.api-mono {
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 11.5px;
}

.api-default {
  padding: 2px 6px;
  color: var(--text-2);
  background: var(--surface-2);
  border-radius: 5px;
  font-family: var(--font-mono);
  font-size: 11px;
  white-space: nowrap;
}

/* Pager */
.docs-pager {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 4px;
}

.pager-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 20px;
}

.pager-card:hover {
  border-color: var(--accent);
}

.pager-card span {
  color: var(--text-3);
  font-size: 12px;
}

.pager-card strong {
  color: var(--text);
  font-size: 14px;
  font-weight: 700;
}

.pager-card--next {
  text-align: right;
}

/* Right TOC */
.docs-toc {
  position: sticky;
  top: calc(var(--header-h) + 20px);
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-left: 16px;
  border-left: 1px solid var(--border);
}

.docs-toc__title {
  color: var(--text);
  font-size: 12px;
  font-weight: 720;
}

.docs-toc__list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.docs-toc__list button {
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

.docs-toc__list button:hover,
.docs-toc__list button.is-active {
  color: var(--accent);
}

.docs-toc__list button.is-active {
  font-weight: 680;
}

.docs-toc__list button.is-active::before {
  content: '';
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: -17px;
  width: 2px;
  background: var(--accent);
  border-radius: 2px;
}

.docs-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 8px;
  padding: 10px 12px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 12px;
  font-size: 11.5px;
}

.docs-meta > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.docs-meta span {
  color: var(--text-3);
}

.docs-meta code {
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 650;
}

.docs-install {
  padding: 12px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 12px;
}

.docs-install p {
  color: var(--text-3);
  font-size: 11px;
  font-weight: 650;
  margin-bottom: 6px;
}

.docs-install__btn {
  display: block;
  width: 100%;
  padding: 6px 8px;
  color: var(--accent-ink);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 10.5px;
  text-align: left;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.docs-install__btn:hover {
  border-color: var(--accent);
}

.dialog-copy {
  color: var(--text-2);
  font-size: 13.5px;
  line-height: 1.7;
}

@media (max-width: 1180px) {
  .docs-layout {
    grid-template-columns: 220px minmax(0, 1fr);
  }

  .docs-toc {
    display: none;
  }
}

@media (max-width: 860px) {
  .docs-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
    padding-top: 18px;
  }

  .docs-mobile-bar {
    display: block;
  }

  .docs-sidebar {
    position: static;
    display: none;
    max-height: none;
    padding: 14px;
    border-right: 0;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
  }

  .docs-sidebar.is-open {
    display: flex;
  }

  .ex-progress-grid,
  .ex-cards,
  .ex-stats,
  .docs-pager {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>

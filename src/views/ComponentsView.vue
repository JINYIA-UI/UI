<script setup>
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  YAlert,
  YBadge,
  YButton,
  YCheckbox,
  YDialog,
  YEmpty,
  YInput,
  YProgress,
  YSelect,
  YSwitch,
  YTabs,
} from '@/components/ui'
import { allComponents, componentGroups, findComponentBySlug } from '@/data/components'
import { useLocale } from '@/composables/useLocale'
import { clearToasts, pushToast } from '@/composables/useToast'
import { copyText } from '@/lib/clipboard'

const route = useRoute()
const { locale, t } = useLocale()

const activeSlug = computed(() => String(route.params.slug || 'button'))
const current = computed(() => findComponentBySlug(activeSlug.value))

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

watch(activeSlug, () => {
  sidebarOpen.value = false
})

watch(locale, () => {
  document.title = `${current.value.name} ${tr(current.value.title)} · JINYIA UI`
})

/* Playground state */
const btn = reactive({
  variant: 'ink',
  size: 'md',
  loading: false,
  disabled: false,
  block: false,
  label: 'Try me',
})

const tabsState = reactive({
  value: 'week',
  showMeta: true,
  hasDisabled: true,
})
const tabsItems = computed(() => [
  { value: 'day', label: t('Daily', '今日'), meta: tabsState.showMeta ? 4 : undefined },
  { value: 'week', label: t('Weekly', '本周'), meta: tabsState.showMeta ? 12 : undefined },
  { value: 'month', label: t('Monthly', '本月'), meta: tabsState.showMeta ? 36 : undefined },
  ...(tabsState.hasDisabled ? [{ value: 'off', label: t('Disabled', '禁用'), disabled: true }] : []),
])

const badgeState = reactive({
  tone: 'indigo',
  size: 'md',
  label: 'In progress',
})

const inputState = reactive({
  value: '',
  size: 'md',
  clearable: true,
  showCount: true,
  disabled: false,
  required: false,
  hasError: false,
})

const selectState = reactive({
  value: 'vue',
  size: 'md',
  disabled: false,
  hasError: false,
})
const selectOptions = computed(() => [
  { value: 'vue', label: 'Vue 3', note: 'Composition API' },
  { value: 'vite', label: 'Vite', note: t('Build tool', '构建工具') },
  { value: 'css', label: 'CSS Variables', note: t('Theming', '主题变量') },
  { value: 'old', label: t('Disabled item', '禁用项'), disabled: true },
])

const switchState = reactive({
  checked: true,
  size: 'md',
  showLabel: true,
  disabled: false,
})

const checkboxState = reactive({
  checked: true,
  withDesc: true,
  disabled: false,
})

const progressState = reactive({
  variant: 'ring',
  tone: 'accent',
  value: 68,
  showValue: true,
})

const alertState = reactive({
  tone: 'info',
  withTitle: true,
  compact: false,
  closable: false,
  key: 0,
})

const emptyState = reactive({
  compact: false,
  withAction: true,
})

const dialogState = reactive({
  open: false,
  size: 'md',
  showClose: true,
  closeOnOverlay: true,
})

const toastState = reactive({
  tone: 'info',
  duration: 4200,
})

function triggerToast(tone = toastState.tone) {
  const titles = {
    ink: t('Notice', '提示'),
    info: t('Info', '信息'),
    success: t('Saved', '已保存'),
    warning: t('Warning', '提醒'),
    danger: t('Error', '出错了'),
  }
  pushToast({
    title: titles[tone] || t('Notice', '提示'),
    message: t('Hover or focus this toast to pause auto-dismiss.', '鼠标停上去会暂停自动关闭。'),
    tone,
    duration: Number(toastState.duration),
  })
}

let alertResetTimer = null
function onAlertClose() {
  alertResetTimer = setTimeout(() => {
    alertState.key += 1
  }, 1500)
}

onBeforeUnmount(() => {
  if (alertResetTimer) clearTimeout(alertResetTimer)
})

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
    case 'badge': {
      const attrs = [`tone="${badgeState.tone}"`]
      if (badgeState.size !== 'md') attrs.push(`size="${badgeState.size}"`)
      return `<YBadge ${attrs.join(' ')}>${badgeState.label}</YBadge>`
    }
    case 'input': {
      const attrs = ['v-model="value"', 'label="Name"', 'placeholder="Enter text"']
      if (inputState.size !== 'md') attrs.push(`size="${inputState.size}"`)
      if (inputState.clearable) attrs.push('clearable')
      if (inputState.showCount) attrs.push('show-count :maxlength="24"')
      if (inputState.required) attrs.push('required')
      if (inputState.disabled) attrs.push('disabled')
      if (inputState.hasError) attrs.push('error="Please enter a value"')
      return `<YInput\n  ${attrs.join('\n  ')}\n/>`
    }
    case 'select': {
      const attrs = ['v-model="value"', 'label="Stack"', ':options="options"']
      if (selectState.size !== 'md') attrs.push(`size="${selectState.size}"`)
      if (selectState.disabled) attrs.push('disabled')
      if (selectState.hasError) attrs.push('error="Pick one option"')
      return `<YSelect\n  ${attrs.join('\n  ')}\n/>`
    }
    case 'switch': {
      const attrs = ['v-model="enabled"', 'label="Auto-save"']
      if (switchState.showLabel) attrs.push('show-label')
      if (switchState.size !== 'md') attrs.push(`size="${switchState.size}"`)
      if (switchState.disabled) attrs.push('disabled')
      return `<YSwitch ${attrs.join(' ')} />`
    }
    case 'checkbox': {
      const attrs = ['v-model="checked"', 'label="Keyboard navigation"']
      if (checkboxState.withDesc) attrs.push('description="Tab loop and Escape support"')
      if (checkboxState.disabled) attrs.push('disabled')
      return `<YCheckbox ${attrs.join(' ')} />`
    }
    case 'progress': {
      const attrs = [`v-model:value="progress"`]
      if (progressState.variant === 'ring') attrs.push('variant="ring" sublabel="Done"')
      else attrs.push('label="Syncing"')
      if (progressState.tone !== 'accent') attrs.push(`tone="${progressState.tone}"`)
      if (!progressState.showValue) attrs.push(':show-value="false"')
      return `<YProgress ${attrs.join(' ')} />`
    }
    case 'alert': {
      const attrs = [`tone="${alertState.tone}"`]
      if (alertState.withTitle) attrs.push('title="Heads up"')
      if (alertState.compact) attrs.push('compact')
      if (alertState.closable) attrs.push('closable')
      return `<YAlert ${attrs.join(' ')}>Your changes are ready to review.</YAlert>`
    }
    case 'empty': {
      const attrs = ['title="No results"', 'description="Try adjusting your search."']
      if (emptyState.compact) attrs.push('compact')
      if (!emptyState.withAction) return `<YEmpty ${attrs.join(' ')} />`
      return `<YEmpty ${attrs.join(' ')}>\n  <template #action>\n    <YButton variant="outline" size="sm">Reset</YButton>\n  </template>\n</YEmpty>`
    }
    case 'dialog': {
      const attrs = ['v-model="open"', 'title="Dialog title"', `size="${dialogState.size}"`]
      if (!dialogState.showClose) attrs.push(':show-close="false"')
      if (!dialogState.closeOnOverlay) attrs.push(':close-on-overlay="false"')
      return `<YDialog ${attrs.join(' ')}>\n  <p>Dialog body content</p>\n</YDialog>`
    }
    case 'toast':
      return `pushToast({\n  title: 'Saved',\n  message: 'Your changes are live.',\n  tone: '${toastState.tone}',\n  duration: ${toastState.duration},\n})`
    default:
      return ''
  }
})

async function copyLiveCode() {
  const ok = await copyText(liveCode.value)
  pushToast({
    title: ok ? t('Copied', '已复制') : t('Copy failed', '复制失败'),
    tone: ok ? 'success' : 'warning',
    duration: 2000,
  })
}

const variantOptions = [
  { value: 'ink', label: 'ink' },
  { value: 'outline', label: 'outline' },
  { value: 'paper', label: 'paper' },
  { value: 'quiet', label: 'quiet' },
  { value: 'danger', label: 'danger' },
]
const sizeOptions3 = [
  { value: 'sm', label: 'sm' },
  { value: 'md', label: 'md' },
  { value: 'lg', label: 'lg' },
]
const sizeOptions2 = [
  { value: 'sm', label: 'sm' },
  { value: 'md', label: 'md' },
]
const badgeToneOptions = [
  { value: 'indigo', label: 'indigo' },
  { value: 'moss', label: 'moss' },
  { value: 'ochre', label: 'ochre' },
  { value: 'cinnabar', label: 'cinnabar' },
  { value: 'ink', label: 'ink' },
]
const progressToneOptions = [
  { value: 'accent', label: 'accent' },
  { value: 'success', label: 'success' },
  { value: 'warning', label: 'warning' },
  { value: 'danger', label: 'danger' },
]
const alertToneOptions = [
  { value: 'info', label: 'info' },
  { value: 'success', label: 'success' },
  { value: 'warning', label: 'warning' },
  { value: 'danger', label: 'danger' },
  { value: 'neutral', label: 'neutral' },
]
const toastToneOptions = [
  { value: 'ink', label: 'ink' },
  { value: 'info', label: 'info' },
  { value: 'success', label: 'success' },
  { value: 'warning', label: 'warning' },
  { value: 'danger', label: 'danger' },
]
</script>

<template>
  <div class="container docs-layout">
    <div class="docs-mobile-bar">
      <YButton variant="outline" size="sm" @click="sidebarOpen = !sidebarOpen">
        {{ sidebarOpen ? t('Hide menu', '收起目录') : `${t('Components', '组件目录')} (${current.name})` }}
      </YButton>
    </div>

    <aside class="docs-sidebar" :class="{ 'is-open': sidebarOpen }" :aria-label="t('Components list', '组件目录')">
      <YInput
        v-model="sidebarFilter"
        size="sm"
        clearable
        :placeholder="t('Filter...', '筛选组件...')"
      />

      <nav class="docs-sidebar__nav">
        <div v-for="group in filteredGroups" :key="group.key" class="docs-group">
          <p class="docs-group__title">{{ tr(group.title) }}</p>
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

    <article class="docs-content">
      <header class="docs-header">
        <div class="docs-header__top">
          <YBadge tone="info" size="sm">{{ tr(current.group) }}</YBadge>
        </div>
        <h1 class="docs-title">
          {{ current.name }}
          <span>{{ tr(current.title) }}</span>
        </h1>
        <p class="docs-summary">{{ tr(current.summary) }}</p>
      </header>

      <section class="docs-section" :aria-label="t('Playground', '交互预览')">
        <h2 class="docs-h2">{{ t('Playground', '试试看') }}</h2>

        <div class="card playground">
          <div class="playground__stage stage-dots">
            <div v-if="current.slug === 'button'" :style="btn.block ? { width: '100%' } : undefined">
              <YButton
                :variant="btn.variant"
                :size="btn.size"
                :loading="btn.loading"
                :disabled="btn.disabled"
                :block="btn.block"
                @click="triggerToast('success')"
              >
                {{ btn.label }}
              </YButton>
            </div>

            <YTabs
              v-else-if="current.slug === 'tabs'"
              v-model="tabsState.value"
              :items="tabsItems"
              :label="t('Tabs preview', '分段标签预览')"
            />

            <YBadge
              v-else-if="current.slug === 'badge'"
              :tone="badgeState.tone"
              :size="badgeState.size"
            >
              {{ badgeState.label }}
            </YBadge>

            <div v-else-if="current.slug === 'input'" class="stage-box">
              <YInput
                v-model="inputState.value"
                :label="t('Name', '名称')"
                :placeholder="t('Enter text', '请输入内容')"
                :size="inputState.size"
                :clearable="inputState.clearable"
                :show-count="inputState.showCount"
                :maxlength="24"
                :required="inputState.required"
                :disabled="inputState.disabled"
                :error="inputState.hasError ? t('Please enter a value', '请填写有效内容') : ''"
                :hint="t('Type to see the clear button and counter.', '输入文字就能看到清空按钮和字数。')"
              />
            </div>

            <div v-else-if="current.slug === 'select'" class="stage-box">
              <YSelect
                v-model="selectState.value"
                :label="t('Stack', '技术栈')"
                :options="selectOptions"
                :size="selectState.size"
                :disabled="selectState.disabled"
                :error="selectState.hasError ? t('Pick one option', '请选择一项') : ''"
              />
            </div>

            <YSwitch
              v-else-if="current.slug === 'switch'"
              v-model="switchState.checked"
              :label="t('Auto-save', '自动保存')"
              :show-label="switchState.showLabel"
              :size="switchState.size"
              :disabled="switchState.disabled"
            />

            <YCheckbox
              v-else-if="current.slug === 'checkbox'"
              v-model="checkboxState.checked"
              :label="t('Keyboard navigation', '启用键盘导航')"
              :description="checkboxState.withDesc ? t('Tab loop and Escape support', '支持 Tab 循环和 Esc 关闭') : ''"
              :disabled="checkboxState.disabled"
            />

            <div v-else-if="current.slug === 'progress'" class="stage-box stage-center">
              <YProgress
                v-model:value="progressState.value"
                :variant="progressState.variant"
                :tone="progressState.tone"
                :show-value="progressState.showValue"
                :label="progressState.variant === 'bar' ? t('Syncing', '同步进度') : ''"
                :sublabel="progressState.variant === 'ring' ? t('Done', '完成度') : ''"
                :size="112"
              />
            </div>

            <div v-else-if="current.slug === 'alert'" class="stage-box">
              <YAlert
                :key="alertState.key"
                :tone="alertState.tone"
                :title="alertState.withTitle ? t('Heads up', '提醒') : ''"
                :compact="alertState.compact"
                :closable="alertState.closable"
                @close="onAlertClose"
              >
                {{ t('Your changes are ready to review. Dismissing resets this preview.', '改动已准备好。关掉后过一会儿会自动恢复，方便继续看。') }}
              </YAlert>
            </div>

            <div v-else-if="current.slug === 'empty'" class="stage-box">
              <YEmpty
                :title="t('No results', '没找到结果')"
                :description="t('Try adjusting your search or reset filters.', '换个关键词试试，或者先重置筛选。')"
                :compact="emptyState.compact"
              >
                <template v-if="emptyState.withAction" #action>
                  <YButton variant="outline" size="sm">{{ t('Reset', '重置') }}</YButton>
                </template>
              </YEmpty>
            </div>

            <YButton v-else-if="current.slug === 'dialog'" @click="dialogState.open = true">
              {{ t('Open dialog', '打开弹窗') }} ({{ dialogState.size }})
            </YButton>

            <div v-else-if="current.slug === 'toast'" class="stage-row">
              <YButton @click="triggerToast(toastState.tone)">{{ t('Show toast', '弹出提示') }}</YButton>
              <YButton variant="outline" @click="clearToasts">{{ t('Clear all', '全部清空') }}</YButton>
            </div>
          </div>

          <div class="playground__controls">
            <template v-if="current.slug === 'button'">
              <YSelect v-model="btn.variant" label="variant" size="sm" :options="variantOptions" />
              <YSelect v-model="btn.size" label="size" size="sm" :options="sizeOptions3" />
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
              <YSelect v-model="badgeState.tone" label="tone" size="sm" :options="badgeToneOptions" />
              <YSelect v-model="badgeState.size" label="size" size="sm" :options="sizeOptions2" />
              <YInput v-model="badgeState.label" :label="t('Label', '文案')" size="sm" :maxlength="14" />
            </template>

            <template v-else-if="current.slug === 'input'">
              <YSelect v-model="inputState.size" label="size" size="sm" :options="sizeOptions2" />
              <div class="ctrl-checks">
                <YSwitch v-model="inputState.clearable" label="clearable" show-label size="sm" />
                <YSwitch v-model="inputState.showCount" label="showCount" show-label size="sm" />
                <YSwitch v-model="inputState.required" label="required" show-label size="sm" />
                <YSwitch v-model="inputState.disabled" label="disabled" show-label size="sm" />
                <YSwitch v-model="inputState.hasError" label="error" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'select'">
              <YSelect v-model="selectState.size" label="size" size="sm" :options="sizeOptions2" />
              <div class="ctrl-checks">
                <YSwitch v-model="selectState.disabled" label="disabled" show-label size="sm" />
                <YSwitch v-model="selectState.hasError" label="error" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'switch'">
              <YSelect v-model="switchState.size" label="size" size="sm" :options="sizeOptions2" />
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

            <template v-else-if="current.slug === 'progress'">
              <YSelect
                v-model="progressState.variant"
                label="variant"
                size="sm"
                :options="[{ value: 'ring', label: 'ring' }, { value: 'bar', label: 'bar' }]"
              />
              <YSelect v-model="progressState.tone" label="tone" size="sm" :options="progressToneOptions" />
              <div class="ctrl-checks">
                <YButton variant="outline" size="sm" @click="progressState.value = Math.max(0, progressState.value - 15)">−15%</YButton>
                <YButton variant="outline" size="sm" @click="progressState.value = Math.min(100, progressState.value + 15)">+15%</YButton>
                <YSwitch v-model="progressState.showValue" label="showValue" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'alert'">
              <YSelect v-model="alertState.tone" label="tone" size="sm" :options="alertToneOptions" />
              <div class="ctrl-checks">
                <YSwitch v-model="alertState.withTitle" label="title" show-label size="sm" />
                <YSwitch v-model="alertState.compact" label="compact" show-label size="sm" />
                <YSwitch v-model="alertState.closable" label="closable" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'empty'">
              <div class="ctrl-checks">
                <YSwitch v-model="emptyState.compact" label="compact" show-label size="sm" />
                <YSwitch v-model="emptyState.withAction" :label="t('Action', '带按钮')" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'dialog'">
              <YSelect v-model="dialogState.size" label="size" size="sm" :options="sizeOptions3" />
              <div class="ctrl-checks">
                <YSwitch v-model="dialogState.showClose" label="showClose" show-label size="sm" />
                <YSwitch v-model="dialogState.closeOnOverlay" :label="t('Overlay close', '点遮罩关闭')" show-label size="sm" />
              </div>
            </template>

            <template v-else-if="current.slug === 'toast'">
              <YSelect v-model="toastState.tone" label="tone" size="sm" :options="toastToneOptions" />
              <YSelect
                v-model="toastState.duration"
                label="duration"
                size="sm"
                :options="[
                  { value: 2400, label: '2400ms' },
                  { value: 4200, label: '4200ms' },
                  { value: 0, label: t('Stay open', '不自动关') },
                ]"
              />
            </template>
          </div>

          <div class="playground__code">
            <div class="code-box playground__code-box">
              <pre>{{ liveCode }}</pre>
              <YButton class="code-box__copy copy-surface" variant="outline" size="sm" @click="copyLiveCode">
                {{ t('Copy', '复制') }}
              </YButton>
            </div>
          </div>
        </div>
      </section>

      <section class="docs-section">
        <h2 class="docs-h2">API</h2>

        <div class="card api-card">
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
                  <td class="api-mono">{{ prop.default }}</td>
                  <td>{{ tr(prop.desc) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div v-if="current.events.length" class="card api-card">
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

        <div v-if="current.slots.length" class="card api-card">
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

      <nav class="docs-pager" :aria-label="t('Component pagination', '组件切换')">
        <RouterLink v-if="prevComp" :to="`/components/${prevComp.slug}`" class="card pager-card">
          <span>{{ t('← Previous', '← 上一个') }}</span>
          <strong>{{ prevComp.name }} · {{ tr(prevComp.title) }}</strong>
        </RouterLink>
        <div v-else></div>

        <RouterLink
          v-if="nextComp"
          :to="`/components/${nextComp.slug}`"
          class="card pager-card pager-card--next"
        >
          <span>{{ t('Next →', '下一个 →') }}</span>
          <strong>{{ nextComp.name }} · {{ tr(nextComp.title) }}</strong>
        </RouterLink>
      </nav>
    </article>

    <YDialog
      v-model="dialogState.open"
      :title="t('Preview dialog', '弹窗预览')"
      :size="dialogState.size"
      :show-close="dialogState.showClose"
      :close-on-overlay="dialogState.closeOnOverlay"
    >
      <p class="dialog-copy">
        {{
          t(
            `Using ${dialogState.size} width. Tab stays trapped inside and Escape closes it.`,
            `当前是 ${dialogState.size} 宽度，打开时焦点留在里面，按 Esc 就能关掉。`,
          )
        }}
      </p>
      <template #footer>
        <YButton variant="quiet" @click="dialogState.open = false">{{ t('Cancel', '取消') }}</YButton>
        <YButton @click="dialogState.open = false">{{ t('Confirm', '确认') }}</YButton>
      </template>
    </YDialog>
  </div>
</template>

<style scoped>
.docs-layout {
  display: grid;
  grid-template-columns: 230px minmax(0, 1fr);
  gap: 32px;
  padding-top: 28px;
  padding-bottom: 24px;
  align-items: start;
}

.docs-mobile-bar {
  display: none;
}

.docs-sidebar {
  position: sticky;
  top: calc(var(--header-h) + 24px);
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-height: calc(100dvh - var(--header-h) - 48px);
  overflow-y: auto;
  padding-right: 6px;
}

.docs-sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.docs-group {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.docs-group__title {
  padding: 0 10px 4px;
  color: var(--text-3);
  font-size: 11.5px;
  font-weight: 700;
}

.docs-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  color: var(--text-2);
  border-radius: 10px;
  font-size: 13px;
}

.docs-link span {
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 600;
}

.docs-link small {
  color: var(--text-3);
  font-size: 11.5px;
}

.docs-link:hover {
  color: var(--text);
  background: var(--surface-2);
}

.docs-link.is-active {
  color: var(--accent);
  background: var(--accent-soft);
}

.docs-link.is-active small {
  color: var(--accent-ink);
}

.docs-content {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.docs-header {
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border);
}

.docs-header__top {
  margin-bottom: 10px;
}

.docs-title {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 12px;
  color: var(--text);
  font-size: clamp(1.65rem, 2.8vw, 2.1rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.025em;
}

.docs-title span {
  color: var(--text-3);
  font-size: 0.68em;
  font-weight: 600;
}

.docs-summary {
  max-width: 66ch;
  margin-top: 10px;
  color: var(--text-2);
  font-size: 14.5px;
  line-height: 1.65;
}

.docs-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.docs-h2 {
  color: var(--text);
  font-size: 17px;
  font-weight: 750;
}

.playground {
  overflow: hidden;
  padding: 0;
}

.playground__stage {
  display: grid;
  place-items: center;
  min-height: 196px;
  padding: 32px 24px;
  border-bottom: 1px solid var(--border);
}

.stage-box {
  width: min(100%, 420px);
}

.stage-center {
  display: grid;
  place-items: center;
}

.stage-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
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
  width: 156px;
}

.ctrl-checks {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 16px;
  min-height: 38px;
}

.playground__code {
  padding: 12px 18px;
  background: var(--surface-2);
}

.playground__code-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 0;
  overflow-x: auto;
  overflow-y: hidden;
  border: 0;
  border-radius: 0;
  background: transparent;
}

.playground__code-box pre {
  padding-right: 0;
  flex: 1 1 auto;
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

.api-card {
  padding: 18px 20px 8px;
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
  min-width: 560px;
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

.docs-pager {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 8px;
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

.dialog-copy {
  color: var(--text-2);
  font-size: 13.5px;
  line-height: 1.7;
}

@media (max-width: 900px) {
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
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
  }

  .docs-sidebar.is-open {
    display: flex;
  }

  .docs-pager {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>

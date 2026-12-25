<script setup>
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
  YAccordion,
  YAlert,
  YAvatar,
  YBadge,
  YButton,
  YCard,
  YCheckbox,
  YDialog,
  YEmpty,
  YInput,
  YProgress,
  YRadioGroup,
  YSelect,
  YSwitch,
  YTabs,
  YTag,
  YTextarea,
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

watch(activeSlug, () => {
  sidebarOpen.value = false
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
    setTimeout(() => {
      tagState.items = ['Vue 3', 'CSS', 'Tokens']
    }, 900)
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
  { value: 'standard', label: t('Standard', '标准模式'), note: t('Balanced spacing for everyday UI.', '适合大多数常规界面。') },
  { value: 'compact', label: t('Compact', '紧凑模式'), note: t('Higher density for tables and tools.', '适合表格和工具栏。') },
  { value: 'locked', label: t('Disabled option', '禁用选项'), disabled: true },
])

const progressState = reactive({ variant: 'bar', tone: 'accent', value: 64, showValue: true })

const alertState = reactive({ tone: 'info', withTitle: true, compact: false, closable: false, key: 0 })

const cardState = reactive({ padding: 'md', hoverable: true, withFooter: true })

const accordionState = reactive({ value: 'a', multiple: false })
const accordionItems = computed(() => [
  { value: 'a', title: t('How do I customize colors?', '怎么改主题色？'), content: t('Override --accent and --button-primary in your global CSS after importing style.css.', '引入 style.css 之后，在全局 CSS 里覆盖 --accent 和 --button-primary 就行。') },
  { value: 'b', title: t('Does it support dark mode?', '支持深色模式吗？'), content: t('Yes. Set data-theme="night" on the html element or call useAppearance().toggleTheme().', '支持。给 html 加上 data-theme="night"，或者调用 useAppearance().toggleTheme()。') },
  { value: 'c', title: t('Can I import one component?', '可以只引单个组件吗？'), content: t('Yes. Import any component directly from @jinyia-ui/ui.', '可以，直接从 @jinyia-ui/ui 按需 import 就行。') },
])

const emptyState = reactive({ compact: false, withAction: true })
const dialogState = reactive({ open: false, size: 'md', showClose: true, closeOnOverlay: true })
const toastState = reactive({ tone: 'info', duration: 4200 })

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
  alertResetTimer = setTimeout(() => { alertState.key += 1 }, 1500)
}
onBeforeUnmount(() => {
  if (alertResetTimer) clearTimeout(alertResetTimer)
})

function scrollToSection(id) {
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

const opt = (arr) => arr.map((v) => ({ value: v, label: v }))
const variantOptions = opt(['ink', 'outline', 'paper', 'quiet', 'danger'])
const size3 = opt(['sm', 'md', 'lg'])
const size2 = opt(['sm', 'md'])
const tones5 = opt(['info', 'success', 'warning', 'danger', 'neutral'])
const badgeTones = opt(['indigo', 'moss', 'ochre', 'cinnabar', 'ink'])
const progressTones = opt(['accent', 'success', 'warning', 'danger'])
const shapes = opt(['circle', 'rounded'])
const dirs = opt(['vertical', 'horizontal'])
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
      <YInput v-model="sidebarFilter" size="sm" clearable :placeholder="t('Filter 18...', '筛选 18 个组件...')" />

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
        <YBadge tone="info" size="sm">{{ tr(current.group) }}</YBadge>
        <h1 class="docs-title">
          {{ current.name }}
          <span>{{ tr(current.title) }}</span>
        </h1>
        <p class="docs-summary">{{ tr(current.summary) }}</p>

        <button type="button" class="import-bar" @click="copyImport">
          <code>{{ importLine }}</code>
          <span>{{ t('Copy', '复制') }}</span>
        </button>
      </header>

      <!-- Playground -->
      <section id="sec-playground" class="docs-section">
        <h2 class="docs-h2">{{ t('Playground', '试试看') }}</h2>

        <div class="card playground">
          <div class="playground__stage stage-dots">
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
              <YTag
                v-for="(item, idx) in tagState.items"
                :key="item"
                :tone="tagState.tone"
                :size="tagState.size"
                :closable="tagState.closable"
                @close="removeTag(idx)"
              >
                {{ item }}
              </YTag>
            </div>

            <div v-else-if="current.slug === 'avatar'" class="stage-row">
              <YAvatar :name="avatarState.name" :size="avatarState.size" :shape="avatarState.shape" />
              <YAvatar name="Alex Chen" :size="avatarState.size" :shape="avatarState.shape" />
              <YAvatar name="Nina Wu" :size="avatarState.size" :shape="avatarState.shape" />
            </div>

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
              />
            </div>

            <div v-else-if="current.slug === 'textarea'" class="stage-box">
              <YTextarea
                v-model="textareaState.value"
                :label="t('Notes', '备注说明')"
                :placeholder="t('Write a short note...', '写点补充说明...')"
                :rows="textareaState.rows"
                :maxlength="160"
                :show-count="textareaState.showCount"
                :disabled="textareaState.disabled"
                :error="textareaState.hasError ? t('Please add more detail', '请再多写一点内容') : ''"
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

            <YSwitch v-else-if="current.slug === 'switch'" v-model="switchState.checked" :label="t('Auto-save', '自动保存')" :show-label="switchState.showLabel" :size="switchState.size" :disabled="switchState.disabled" />

            <YCheckbox v-else-if="current.slug === 'checkbox'" v-model="checkboxState.checked" :label="t('Keyboard navigation', '启用键盘导航')" :description="checkboxState.withDesc ? t('Tab loop and Escape support', '支持 Tab 循环和 Esc 关闭') : ''" :disabled="checkboxState.disabled" />

            <div v-else-if="current.slug === 'radio'" class="stage-box">
              <YRadioGroup v-model="radioState.value" :label="t('Layout density', '布局密度')" :direction="radioState.direction" :options="radioOptions" :disabled="radioState.disabled" />
            </div>

            <div v-else-if="current.slug === 'progress'" class="stage-box stage-center">
              <YProgress
                v-model:value="progressState.value"
                :variant="progressState.variant"
                :tone="progressState.tone"
                :show-value="progressState.showValue"
                :label="progressState.variant === 'bar' ? t('Syncing (drag me)', '同步进度（可拖动）') : ''"
                :sublabel="progressState.variant === 'ring' ? t('Done', '完成度') : ''"
                :size="112"
              />
            </div>

            <div v-else-if="current.slug === 'alert'" class="stage-box">
              <YAlert :key="alertState.key" :tone="alertState.tone" :title="alertState.withTitle ? t('Heads up', '提醒') : ''" :compact="alertState.compact" :closable="alertState.closable" @close="onAlertClose">
                {{ t('Your changes are ready to review.', '改动已准备好，可以继续了。') }}
              </YAlert>
            </div>

            <div v-else-if="current.slug === 'card'" class="stage-box">
              <YCard :title="t('Project summary', '项目概览')" :subtitle="t('Updated 5 minutes ago', '5 分钟前更新')" :padding="cardState.padding" :hoverable="cardState.hoverable">
                <template #extra>
                  <YBadge tone="success" size="sm">{{ t('Active', '进行中') }}</YBadge>
                </template>
                <p>{{ t('Clean container for grouped forms, metrics, or release notes.', '适合用来装表单、数据或更新说明。') }}</p>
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
              <YEmpty :title="t('No results', '没找到结果')" :description="t('Try adjusting your search or reset filters.', '换个关键词试试，或者先重置筛选。')" :compact="emptyState.compact">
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
                <YSwitch
                  :model-value="accordionState.multiple"
                  label="multiple"
                  show-label
                  size="sm"
                  @update:model-value="(v) => { accordionState.multiple = v; accordionState.value = v ? ['a'] : 'a' }"
                />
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
          </div>

          <div class="playground__code">
            <div class="code-box playground__code-box">
              <pre>{{ liveCode }}</pre>
              <YButton class="code-box__copy" variant="outline" size="sm" @click="copyLiveCode">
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
                  <td class="api-mono">{{ prop.default }}</td>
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
    </article>

    <!-- Right sticky TOC -->
    <aside class="docs-toc" :aria-label="t('On this page', '本页目录')">
      <p class="docs-toc__title">{{ t('On this page', '本页目录') }}</p>
      <ul class="docs-toc__list">
        <li><button type="button" @click="scrollToSection('sec-playground')">{{ t('Playground', '试试看') }}</button></li>
        <li><button type="button" @click="scrollToSection('sec-props')">Props</button></li>
        <li v-if="current.events.length"><button type="button" @click="scrollToSection('sec-events')">Events</button></li>
        <li v-if="current.slots.length"><button type="button" @click="scrollToSection('sec-slots')">Slots</button></li>
      </ul>

      <div class="docs-install">
        <p>{{ t('Install', '安装') }}</p>
        <button type="button" class="docs-install__btn" @click="copyInstall">
          <code>npm i @jinyia-ui/ui</code>
        </button>
      </div>
    </aside>

    <YDialog v-model="dialogState.open" :title="t('Preview dialog', '弹窗预览')" :size="dialogState.size" :show-close="dialogState.showClose" :close-on-overlay="dialogState.closeOnOverlay">
      <p class="dialog-copy">
        {{ t(`Using ${dialogState.size} width. Tab stays trapped inside and Escape closes it.`, `当前是 ${dialogState.size} 宽度，打开时焦点留在里面，按 Esc 就能关掉。`) }}
      </p>
      <template #footer>
        <YButton variant="quiet" @click="dialogState.open = false">{{ t('Cancel', '取消') }}</YButton>
        <YButton @click="dialogState.open = false">{{ t('Confirm', '确认') }}</YButton>
      </template>
    </YDialog>
  </div>
</template>

<style scoped>
/* 3-column modern Vue docs layout */
.docs-layout {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr) 184px;
  gap: 28px;
  padding-top: 28px;
  padding-bottom: 24px;
  align-items: start;
}

.docs-mobile-bar {
  display: none;
}

/* Left sidebar */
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
  gap: 16px;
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
  font-size: 11.5px;
  font-weight: 700;
}

.docs-group__title span {
  font-family: var(--font-mono);
  font-size: 10.5px;
  opacity: 0.7;
}

.docs-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 10px;
  color: var(--text-2);
  border-radius: 10px;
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

.docs-link.is-active small {
  color: var(--accent-ink);
}

/* Main content */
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

.docs-title {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 10px;
  color: var(--text);
  font-size: clamp(1.6rem, 2.6vw, 2rem);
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
  gap: 14px;
}

.docs-h2 {
  color: var(--text);
  font-size: 17px;
  font-weight: 750;
}

/* Playground */
.playground {
  overflow: hidden;
  padding: 0;
}

.playground__stage {
  display: grid;
  place-items: center;
  min-height: 192px;
  padding: 30px 24px;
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

/* API tables */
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
  top: calc(var(--header-h) + 24px);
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
  gap: 6px;
}

.docs-toc__list button {
  padding: 2px 0;
  color: var(--text-3);
  background: transparent;
  border: 0;
  cursor: pointer;
  font-size: 12.5px;
  text-align: left;
}

.docs-toc__list button:hover {
  color: var(--accent);
}

.docs-install {
  margin-top: 10px;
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

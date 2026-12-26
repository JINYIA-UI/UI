<script>
let drawerSequence = 0
let openDrawerCount = 0
let savedDrawerOverflow = ''

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
</script>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'

defineOptions({ name: 'YDrawer' })

const props = defineProps({
  modelValue: Boolean,
  title: { type: String, default: '' },
  eyebrow: { type: String, default: '' },
  side: {
    type: String,
    default: 'right',
    validator: (value) => ['right', 'left'].includes(value),
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
  closeOnOverlay: { type: Boolean, default: true },
  closeOnEsc: { type: Boolean, default: true },
  showClose: { type: Boolean, default: true },
})

const emit = defineEmits(['update:modelValue', 'opened', 'closed'])

const uid = useId()
const mounted = ref(false)
const titleId = `${uid}-title`
const panelRef = ref(null)
let returnFocus = null
let active = false

function close() {
  emit('update:modelValue', false)
}

function focusableItems() {
  const panel = panelRef.value
  if (!panel) return []

  return Array.from(panel.querySelectorAll(FOCUSABLE)).filter(
    (element) => element.getClientRects().length > 0,
  )
}

function onKeydown(event) {
  if (!props.modelValue) return

  if (event.key === 'Escape') {
    if (!props.closeOnEsc) return
    event.preventDefault()
    event.stopPropagation()
    close()
    return
  }

  if (event.key !== 'Tab') return

  const panel = panelRef.value
  const items = focusableItems()

  if (!panel || items.length === 0) {
    event.preventDefault()
    panel?.focus({ preventScroll: true })
    return
  }

  const first = items[0]
  const last = items[items.length - 1]
  const current = document.activeElement
  const atPanel = current === panel || !panel.contains(current)

  if (event.shiftKey) {
    if (atPanel || current === first) {
      event.preventDefault()
      last.focus()
    }
  } else if (atPanel || current === last) {
    event.preventDefault()
    first.focus()
  }
}

function onFocusIn(event) {
  const panel = panelRef.value
  if (!panel || panel.contains(event.target)) return
  panel.focus({ preventScroll: true })
}

function activate() {
  if (active || typeof document === 'undefined') return
  active = true

  returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
  if (openDrawerCount === 0) {
    savedDrawerOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
  }
  openDrawerCount += 1

  window.addEventListener('keydown', onKeydown, true)
  window.addEventListener('focusin', onFocusIn, true)

  nextTick(() => {
    const panel = panelRef.value
    if (!panel) return

    const preferred = panel.querySelector('[data-autofocus]') || panel
    preferred.focus({ preventScroll: true })
    emit('opened')
  })
}

function deactivate(shouldEmit = true) {
  if (!active) return
  active = false

  window.removeEventListener('keydown', onKeydown, true)
  window.removeEventListener('focusin', onFocusIn, true)

  openDrawerCount = Math.max(0, openDrawerCount - 1)
  if (openDrawerCount === 0) {
    document.documentElement.style.overflow = savedDrawerOverflow
  }

  const target = returnFocus
  returnFocus = null
  if (target && target.isConnected) {
    target.focus({ preventScroll: true })
  }

  if (shouldEmit) emit('closed')
}

watch(
  () => props.modelValue,
  (open) => {
    if (open) activate()
    else deactivate(true)
  },
)

onMounted(() => {
  mounted.value = true
  if (props.modelValue) activate()
})

onBeforeUnmount(() => {
  deactivate(false)
})
</script>

<template>
  <Teleport v-if="mounted" to="body">
    <Transition name="y-drawer">
      <div v-if="modelValue" class="y-drawer" :class="`y-drawer--${side}`">
        <div class="y-drawer__scrim" aria-hidden="true" @click="closeOnOverlay && close()"></div>

        <aside
          ref="panelRef"
          class="y-drawer__panel"
          :class="[`y-drawer__panel--${size}`, `y-drawer__panel--${side}`]"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="title ? titleId : undefined"
          tabindex="-1"
        >
          <button
            v-if="showClose"
            class="y-drawer__close"
            type="button"
            aria-label="Close drawer"
            @click="close"
          >
            <span aria-hidden="true">×</span>
          </button>

          <header class="y-drawer__head" :class="{ 'has-close': showClose }">
            <p v-if="eyebrow" class="y-drawer__eyebrow">{{ eyebrow }}</p>
            <h2 v-if="title" :id="titleId" class="y-drawer__title">{{ title }}</h2>
          </header>

          <div class="y-drawer__body">
            <slot />
          </div>

          <footer v-if="$slots.footer" class="y-drawer__foot">
            <slot name="footer" />
          </footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.y-drawer {
  position: fixed;
  inset: 0;
  z-index: 210;
  display: flex;
}

.y-drawer--right {
  justify-content: flex-end;
}

.y-drawer--left {
  justify-content: flex-start;
}

.y-drawer__scrim {
  position: absolute;
  inset: 0;
  background: var(--scrim);
}

.y-drawer__panel {
  position: relative;
  display: flex;
  flex-direction: column;
  width: min(100vw, 440px);
  height: 100dvh;
  overflow: hidden;
  color: var(--text);
  background: var(--surface);
  box-shadow: var(--shadow-lg);
  outline: none;
}

.y-drawer__panel--right {
  border-left: 1px solid var(--border);
  border-radius: var(--radius-xl) 0 0 var(--radius-xl);
}

.y-drawer__panel--left {
  border-right: 1px solid var(--border);
  border-radius: 0 var(--radius-xl) var(--radius-xl) 0;
}

.y-drawer__panel--sm {
  width: min(100vw, 340px);
}

.y-drawer__panel--lg {
  width: min(100vw, 600px);
}

.y-drawer__close {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  padding: 0;
  color: var(--text-2);
  background: var(--surface-2);
  border: 0;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: color var(--dur-1) var(--ease-out), background-color var(--dur-1) var(--ease-out), transform 100ms var(--ease-out);
}

.y-drawer__close:active {
  transform: scale(0.94);
}

.y-drawer__close span {
  font-family: var(--font-ui);
  font-size: 20px;
  font-weight: 400;
  line-height: 1;
  transform: translateY(-1px);
}

.y-drawer__close:hover {
  color: var(--accent);
  background: var(--accent-soft);
}

.y-drawer__head {
  flex: none;
  padding: 24px 24px 16px;
  border-bottom: 1px solid var(--hairline);
}

.y-drawer__head.has-close {
  padding-right: 64px;
}

.y-drawer__eyebrow {
  display: inline-flex;
  align-items: center;
  margin-bottom: 8px;
  padding: 3px 8px;
  color: var(--accent);
  background: var(--accent-soft);
  border-radius: var(--radius-xs);
  font-size: 10.5px;
  font-weight: 700;
  line-height: 1.4;
}

.y-drawer__title {
  color: var(--text);
  font-family: var(--font-ui);
  font-size: 1.25rem;
  font-weight: 760;
  line-height: 1.25;
  letter-spacing: -0.02em;
}

.y-drawer__body {
  flex: 1 1 auto;
  min-height: 0;
  padding: 20px 24px;
  overflow-y: auto;
  overscroll-behavior: contain;
  color: var(--text-2);
  font-size: 13.5px;
  line-height: 1.65;
}

.y-drawer__foot {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 24px 20px;
  border-top: 1px solid var(--hairline);
}

.y-drawer-enter-active,
.y-drawer-leave-active {
  transition: opacity 260ms var(--ease-out);
}

.y-drawer-enter-active .y-drawer__scrim,
.y-drawer-leave-active .y-drawer__scrim {
  transition: opacity 200ms var(--ease-out);
}

.y-drawer-enter-from .y-drawer__scrim,
.y-drawer-leave-to .y-drawer__scrim {
  opacity: 0;
}

.y-drawer-enter-active .y-drawer__panel,
.y-drawer-leave-active .y-drawer__panel {
  transition: transform 260ms var(--ease-out);
}

.y-drawer-enter-from .y-drawer__panel--right,
.y-drawer-leave-to .y-drawer__panel--right {
  transform: translateX(100%);
}

.y-drawer-enter-from .y-drawer__panel--left,
.y-drawer-leave-to .y-drawer__panel--left {
  transform: translateX(-100%);
}

@media (max-width: 560px) {
  .y-drawer__panel--right,
  .y-drawer__panel--left {
    width: 100vw;
    border: 0;
    border-radius: 0;
  }
}
</style>

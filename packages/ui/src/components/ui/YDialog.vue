<script>
let dialogSequence = 0
let openDialogCount = 0
let savedOverflow = ''

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
</script>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'

defineOptions({ name: 'YDialog' })

const props = defineProps({
  modelValue: Boolean,
  title: { type: String, default: '' },
  eyebrow: { type: String, default: '' },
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
  if (openDialogCount === 0) {
    savedOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
  }
  openDialogCount += 1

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

  openDialogCount = Math.max(0, openDialogCount - 1)
  if (openDialogCount === 0) {
    document.documentElement.style.overflow = savedOverflow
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
    <Transition name="y-dialog">
      <div v-if="modelValue" class="y-dialog">
        <div class="y-dialog__scrim" aria-hidden="true" @click="closeOnOverlay && close()"></div>

        <section
          ref="panelRef"
          class="y-dialog__panel"
          :class="`y-dialog__panel--${size}`"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="title ? titleId : undefined"
          tabindex="-1"
        >
          <button
            v-if="showClose"
            class="y-dialog__close"
            type="button"
            aria-label="关闭弹窗"
            @click="close"
          >
            <span aria-hidden="true">×</span>
          </button>

          <header class="y-dialog__head" :class="{ 'has-close': showClose }">
            <p v-if="eyebrow" class="y-dialog__eyebrow">{{ eyebrow }}</p>
            <h2 v-if="title" :id="titleId" class="y-dialog__title">{{ title }}</h2>
          </header>

          <div class="y-dialog__body">
            <slot />
          </div>

          <footer v-if="$slots.footer" class="y-dialog__foot">
            <slot name="footer" />
          </footer>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.y-dialog {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  place-items: center;
  padding: 24px;
}

.y-dialog__scrim {
  position: absolute;
  inset: 0;
  background: var(--scrim);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}

.y-dialog__panel {
  position: relative;
  display: flex;
  flex-direction: column;
  width: min(100%, 520px);
  max-height: calc(100dvh - 48px);
  overflow: hidden;
  color: var(--text);
  background: var(--surface);
  border: 0;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
  outline: none;
}

.y-dialog__panel--sm {
  width: min(100%, 400px);
}

.y-dialog__panel--lg {
  width: min(100%, 680px);
}

.y-dialog__panel:focus,
.y-dialog__panel:focus-visible {
  outline: none;
}

.y-dialog__close {
  position: absolute;
  top: 18px;
  right: 18px;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  padding: 0;
  color: var(--text-2);
  background: var(--surface-2);
  border: 0;
  border-radius: 12px;
  cursor: pointer;
  transition: color var(--dur-1) var(--ease-out), background-color var(--dur-1) var(--ease-out), transform 100ms var(--ease-out);
}

.y-dialog__close:active {
  transform: scale(0.94);
}

.y-dialog__close span {
  font-family: var(--font-ui);
  font-size: 22px;
  font-weight: 400;
  line-height: 1;
  transform: translateY(-1px);
}

.y-dialog__close:hover {
  color: var(--accent);
  background: var(--accent-soft);
}

.y-dialog__close:focus-visible {
  outline-offset: 2px;
}

.y-dialog__head {
  flex: none;
  padding: 26px 26px 8px;
}

.y-dialog__head.has-close {
  padding-right: 64px;
}

.y-dialog__eyebrow {
  display: inline-flex;
  align-items: center;
  margin-bottom: 10px;
  padding: 4px 8px;
  color: var(--accent);
  background: var(--accent-soft);
  border-radius: var(--radius-xs);
  font-size: 10.5px;
  font-weight: 750;
  line-height: 1.4;
  letter-spacing: 0.02em;
}

.y-dialog__title {
  color: var(--text);
  font-family: var(--font-ui);
  font-size: clamp(1.4rem, 2.7vw, 1.65rem);
  font-weight: 760;
  line-height: 1.25;
  letter-spacing: -0.03em;
}

.y-dialog__body {
  flex: 1 1 auto;
  min-height: 0;
  padding: 10px 26px 22px;
  overflow-y: auto;
  overscroll-behavior: contain;
  color: var(--text-2);
  font-size: 13px;
  line-height: 1.7;
}

.y-dialog__foot {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  padding: 0 26px 26px;
}

.y-dialog-enter-active .y-dialog__scrim,
.y-dialog-leave-active .y-dialog__scrim {
  transition: opacity 180ms var(--ease-out);
}

.y-dialog-enter-from .y-dialog__scrim,
.y-dialog-leave-to .y-dialog__scrim {
  opacity: 0;
}

.y-dialog-enter-active .y-dialog__panel,
.y-dialog-leave-active .y-dialog__panel {
  transition: opacity 220ms var(--ease-out), transform 220ms var(--ease-out);
}

.y-dialog-enter-from .y-dialog__panel,
.y-dialog-leave-to .y-dialog__panel {
  opacity: 0;
  transform: translateY(10px) scale(0.97);
}

.y-dialog-enter-active,
.y-dialog-leave-active {
  transition: opacity 220ms var(--ease-out);
}

@media (max-width: 560px) {
  .y-dialog {
    place-items: end center;
    padding: 12px;
  }

  .y-dialog__panel {
    width: 100%;
    max-height: 90dvh;
  }

  .y-dialog__head {
    padding: 22px 20px 8px;
  }

  .y-dialog__head.has-close {
    padding-right: 58px;
  }

  .y-dialog__close {
    top: 14px;
    right: 14px;
  }

  .y-dialog__body {
    padding: 10px 20px 20px;
  }

  .y-dialog__foot {
    gap: 8px;
    padding: 0 20px 20px;
  }

  .y-dialog__foot :deep(.y-btn) {
    flex: 1 1 auto;
  }
}
</style>

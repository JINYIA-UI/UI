<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const mounted = ref(false)
defineOptions({ name: 'YPopover' })

const props = defineProps({
  modelValue: { type: Boolean, default: undefined },
  title: { type: String, default: '' },
  placement: {
    type: String,
    default: 'bottom',
    validator: (value) => ['top', 'bottom', 'left', 'right'].includes(value),
  },
  width: { type: String, default: '260px' },
  disabled: Boolean,
})

const emit = defineEmits(['update:modelValue', 'open', 'close'])

const triggerWrapRef = ref(null)
const panelRef = ref(null)
const internalOpen = ref(false)
const panelStyle = ref({})

const isControlled = () => typeof props.modelValue === 'boolean'
const isOpen = () => (isControlled() ? props.modelValue : internalOpen.value)

function setOpen(next) {
  if (props.disabled && next) return
  if (isControlled()) {
    emit('update:modelValue', next)
  } else {
    internalOpen.value = next
  }
  if (next) emit('open')
  else emit('close')
}

function toggle() {
  setOpen(!isOpen())
}

function updatePosition() {
  if (typeof window === 'undefined') return
  const triggerEl = triggerWrapRef.value
  const panelEl = panelRef.value
  if (!triggerEl) return

  const rect = triggerEl.getBoundingClientRect()
  const gap = 8
  const margin = 8
  const pW = panelEl?.offsetWidth || parseInt(props.width, 10) || 260
  const pH = panelEl?.offsetHeight || 120

  let placed = props.placement
  if (placed === 'bottom' && window.innerHeight - rect.bottom - gap - margin < pH && rect.top - gap - margin > pH) {
    placed = 'top'
  } else if (placed === 'top' && rect.top - gap - margin < pH && window.innerHeight - rect.bottom - gap - margin > pH) {
    placed = 'bottom'
  }

  let top = 0
  let left = 0

  if (placed === 'top') {
    top = rect.top - pH - gap
    left = rect.left + rect.width / 2 - pW / 2
  } else if (placed === 'bottom') {
    top = rect.bottom + gap
    left = rect.left + rect.width / 2 - pW / 2
  } else if (placed === 'left') {
    top = rect.top + rect.height / 2 - pH / 2
    left = rect.left - pW - gap
  } else {
    top = rect.top + rect.height / 2 - pH / 2
    left = rect.right + gap
  }

  left = Math.max(margin, Math.min(left, window.innerWidth - pW - margin))
  top = Math.max(margin, Math.min(top, window.innerHeight - pH - margin))

  panelStyle.value = {
    top: `${top}px`,
    left: `${left}px`,
    width: props.width,
  }
}

function onViewportChange() {
  if (!isOpen()) return
  updatePosition()
}

function onPointerDown(event) {
  if (!isOpen()) return
  if (triggerWrapRef.value?.contains(event.target)) return
  if (panelRef.value?.contains(event.target)) return
  setOpen(false)
}

function onKeydown(event) {
  if (!isOpen()) return
  if (event.key === 'Escape') {
    event.stopPropagation()
    setOpen(false)
  }
}

watch(
  () => isOpen(),
  (open) => {
    if (open) {
      updatePosition()
      window.addEventListener('resize', onViewportChange)
      window.addEventListener('scroll', onViewportChange, true)
      nextTick(updatePosition)
    } else {
      window.removeEventListener('resize', onViewportChange)
      window.removeEventListener('scroll', onViewportChange, true)
    }
  },
)

onMounted(() => {
  mounted.value = true
  document.addEventListener('pointerdown', onPointerDown)
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onViewportChange)
  window.removeEventListener('scroll', onViewportChange, true)
})
</script>

<template>
  <span ref="triggerWrapRef" class="y-popover-trigger" @click="toggle">
    <slot />
  </span>

  <Teleport v-if="mounted" to="body">
    <Transition name="y-popover">
      <div
        v-if="isOpen()"
        ref="panelRef"
        class="y-popover"
        :style="panelStyle"
        role="dialog"
      >
        <p v-if="title" class="y-popover__title">{{ title }}</p>
        <div class="y-popover__body">
          <slot name="content" :close="() => setOpen(false)" />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.y-popover-trigger {
  display: inline-flex;
  align-items: center;
}

.y-popover {
  position: fixed;
  z-index: 310;
  max-width: calc(100vw - 16px);
  padding: 14px 16px;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
}

.y-popover__title {
  margin-bottom: 6px;
  color: var(--text);
  font-size: 13px;
  font-weight: 720;
  line-height: 1.4;
}

.y-popover__body {
  color: var(--text-2);
  font-size: 12.5px;
  line-height: 1.6;
}

.y-popover-enter-active,
.y-popover-leave-active {
  transition: opacity 150ms var(--ease-out), transform 150ms var(--ease-out);
}

.y-popover-enter-from,
.y-popover-leave-to {
  opacity: 0;
  transform: translateY(-4px) scale(0.97);
}
</style>

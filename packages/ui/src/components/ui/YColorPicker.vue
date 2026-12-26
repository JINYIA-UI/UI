<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

defineOptions({ name: 'YColorPicker' })

const props = defineProps({
  modelValue: { type: String, default: '#0052d9' },
  label: { type: String, default: '' },
  presets: {
    type: Array,
    default: () => [
      '#0052d9', '#366ef4', '#0284c7', '#0891b2',
      '#059669', '#65a30d', '#d97706', '#dc2626',
      '#db2777', '#7c3aed', '#475569', '#0f172a',
    ],
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md'].includes(v),
  },
  disabled: Boolean,
})

const emit = defineEmits(['update:modelValue', 'change'])

const mounted = ref(false)
const open = ref(false)
const draft = ref(props.modelValue)
const triggerRef = ref(null)
const panelRef = ref(null)
const panelStyle = ref({})

watch(
  () => props.modelValue,
  (v) => {
    draft.value = v
  },
)

function updatePosition() {
  if (typeof window === 'undefined' || !triggerRef.value) return
  const rect = triggerRef.value.getBoundingClientRect()
  const panelW = 236
  const panelH = 166
  const gap = 6
  const margin = 8
  const spaceBelow = window.innerHeight - rect.bottom - gap - margin
  const openUp = spaceBelow < panelH && rect.top > panelH
  const left = Math.max(margin, Math.min(rect.left, window.innerWidth - panelW - margin))

  panelStyle.value = {
    position: 'fixed',
    left: `${left}px`,
    width: `${panelW}px`,
    top: openUp ? 'auto' : `${rect.bottom + gap}px`,
    bottom: openUp ? `${window.innerHeight - rect.top + gap}px` : 'auto',
    zIndex: 95,
  }
}

function toggleOpen() {
  if (props.disabled) return
  open.value = !open.value
  if (open.value) {
    draft.value = props.modelValue
    nextTick(updatePosition)
  }
}

function commitColor(hex) {
  const cleaned = String(hex || '').trim()
  if (!/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(cleaned)) return
  draft.value = cleaned
  emit('update:modelValue', cleaned)
  emit('change', cleaned)
}

function pickPreset(hex) {
  commitColor(hex)
  open.value = false
}

function onPointerDown(e) {
  if (!open.value) return
  if (triggerRef.value?.contains(e.target) || panelRef.value?.contains(e.target)) return
  open.value = false
}

function onKeydown(e) {
  if (e.key === 'Escape' && open.value) {
    open.value = false
    triggerRef.value?.focus?.()
  }
}

function onViewportChange() {
  if (open.value) updatePosition()
}

onMounted(() => {
  mounted.value = true
  document.addEventListener('pointerdown', onPointerDown)
  document.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onViewportChange)
  window.addEventListener('scroll', onViewportChange, true)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onViewportChange)
  window.removeEventListener('scroll', onViewportChange, true)
})
</script>

<template>
  <div class="y-color" :class="[`y-color--${size}`, { 'is-disabled': disabled }]">
    <label v-if="label" class="y-color__label" @click="toggleOpen">{{ label }}</label>

    <button
      ref="triggerRef"
      type="button"
      class="y-color__trigger"
      :class="{ 'is-open': open }"
      :disabled="disabled"
      :aria-expanded="open"
      aria-haspopup="dialog"
      @click="toggleOpen"
    >
      <span class="y-color__swatch" :style="{ background: modelValue }" aria-hidden="true"></span>
      <code class="y-color__value">{{ modelValue }}</code>
      <span class="y-color__caret" aria-hidden="true"></span>
    </button>

    <Teleport v-if="mounted" to="body">
      <Transition name="y-color-pop">
        <div
          v-if="open"
          ref="panelRef"
          class="y-color__panel"
          :style="panelStyle"
          role="dialog"
          aria-label="选择颜色"
        >
          <div class="y-color__grid">
            <button
              v-for="hex in presets"
              :key="hex"
              type="button"
              class="y-color__preset"
              :class="{ 'is-active': modelValue.toLowerCase() === hex.toLowerCase() }"
              :style="{ background: hex }"
              :aria-label="hex"
              @click="pickPreset(hex)"
            ></button>
          </div>

          <div class="y-color__input-row">
            <span class="y-color__preview" :style="{ background: draft }" aria-hidden="true"></span>
            <input
              v-model="draft"
              type="text"
              class="y-color__input"
              maxlength="7"
              placeholder="#0052d9"
              @change="commitColor(draft)"
              @keydown.enter.prevent="commitColor(draft); open = false"
            />
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.y-color {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.y-color__label {
  color: var(--text);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.y-color__trigger {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  height: 40px;
  padding: 0 12px 0 9px;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  cursor: pointer;
  font-family: var(--font-ui);
  transition: border-color 140ms var(--ease-out);
}

.y-color--sm .y-color__trigger {
  height: 34px;
  padding: 0 10px 0 7px;
  border-radius: 10px;
}

.y-color__trigger:hover:not(:disabled),
.y-color__trigger.is-open {
  border-color: var(--accent);
}

.y-color.is-disabled .y-color__trigger {
  opacity: 0.55;
  cursor: not-allowed;
}

.y-color__swatch {
  flex: none;
  width: 22px;
  height: 22px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 7px;
}

.y-color--sm .y-color__swatch {
  width: 18px;
  height: 18px;
  border-radius: 5px;
}

.y-color__value {
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 600;
}

.y-color__caret {
  width: 6px;
  height: 6px;
  margin-left: auto;
  border-right: 1.5px solid var(--text-3);
  border-bottom: 1.5px solid var(--text-3);
  transform: translateY(-1.5px) rotate(45deg);
}

.y-color__panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 12px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
}

.y-color__grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 8px;
}

.y-color__preset {
  width: 100%;
  aspect-ratio: 1;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 7px;
  cursor: pointer;
  transition: transform 120ms var(--ease-out);
}

.y-color__preset:hover {
  transform: scale(1.1);
}

.y-color__preset.is-active {
  outline: 2px solid var(--text);
  outline-offset: 2px;
}

.y-color__input-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.y-color__preview {
  flex: none;
  width: 24px;
  height: 24px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 6px;
}

.y-color__input {
  flex: 1 1 auto;
  min-width: 0;
  height: 32px;
  padding: 0 9px;
  color: var(--text);
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 8px;
  font-family: var(--font-mono);
  font-size: 12.5px;
  outline: none;
}

.y-color__input:focus {
  border-color: var(--accent);
}

.y-color-pop-enter-active,
.y-color-pop-leave-active {
  transition: opacity 130ms var(--ease-out), transform 130ms var(--ease-out);
}

.y-color-pop-enter-from,
.y-color-pop-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>

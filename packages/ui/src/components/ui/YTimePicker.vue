<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

defineOptions({ name: 'YTimePicker' })

const props = defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, default: '' },
  placeholder: { type: String, default: '选择时间' },
  showSeconds: Boolean,
  clearable: Boolean,
  disabled: Boolean,
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md'].includes(v),
  },
})

const emit = defineEmits(['update:modelValue', 'change', 'clear'])

const mounted = ref(false)
const open = ref(false)
const triggerRef = ref(null)
const panelRef = ref(null)
const panelStyle = ref({})

const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'))
const minutes = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'))
const seconds = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'))

const parsed = computed(() => {
  const parts = String(props.modelValue || '').split(':')
  return {
    h: parts[0]?.padStart(2, '0') || '00',
    m: parts[1]?.padStart(2, '0') || '00',
    s: parts[2]?.padStart(2, '0') || '00',
  }
})

function updatePosition() {
  if (typeof window === 'undefined' || !triggerRef.value) return
  const rect = triggerRef.value.getBoundingClientRect()
  const panelW = props.showSeconds ? 216 : 148
  const panelH = 224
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
  if (open.value) nextTick(updatePosition)
}

function commitPart(kind, value) {
  const h = kind === 'h' ? value : parsed.value.h
  const m = kind === 'm' ? value : parsed.value.m
  const s = kind === 's' ? value : parsed.value.s
  const next = props.showSeconds ? `${h}:${m}:${s}` : `${h}:${m}`
  emit('update:modelValue', next)
  emit('change', next)
}

function clearValue(e) {
  e.stopPropagation()
  emit('update:modelValue', '')
  emit('change', '')
  emit('clear')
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
  <div class="y-tp" :class="[`y-tp--${size}`, { 'is-disabled': disabled }]">
    <label v-if="label" class="y-tp__label" @click="toggleOpen">{{ label }}</label>

    <button
      ref="triggerRef"
      type="button"
      class="y-tp__trigger"
      :class="{ 'is-open': open }"
      :disabled="disabled"
      :aria-expanded="open"
      aria-haspopup="dialog"
      @click="toggleOpen"
    >
      <span class="y-tp__value" :class="{ 'is-placeholder': !modelValue }">
        {{ modelValue || placeholder }}
      </span>
      <span
        v-if="clearable && modelValue && !disabled"
        class="y-tp__clear"
        role="button"
        tabindex="-1"
        aria-label="Clear time"
        @click="clearValue"
      >×</span>
      <span v-else class="y-tp__caret" aria-hidden="true"></span>
    </button>

    <Teleport v-if="mounted" to="body">
      <Transition name="y-tp-pop">
        <div v-if="open" ref="panelRef" class="y-tp__panel" :style="panelStyle" role="dialog" aria-label="Time picker">
          <div class="y-tp__cols" :class="{ 'has-sec': showSeconds }">
            <div class="y-tp__col">
              <button
                v-for="h in hours"
                :key="h"
                type="button"
                class="y-tp__cell"
                :class="{ 'is-active': h === parsed.h }"
                @click="commitPart('h', h)"
              >{{ h }}</button>
            </div>
            <div class="y-tp__col">
              <button
                v-for="m in minutes"
                :key="m"
                type="button"
                class="y-tp__cell"
                :class="{ 'is-active': m === parsed.m }"
                @click="commitPart('m', m)"
              >{{ m }}</button>
            </div>
            <div v-if="showSeconds" class="y-tp__col">
              <button
                v-for="s in seconds"
                :key="s"
                type="button"
                class="y-tp__cell"
                :class="{ 'is-active': s === parsed.s }"
                @click="commitPart('s', s)"
              >{{ s }}</button>
            </div>
          </div>
          <div class="y-tp__foot">
            <button type="button" class="y-tp__ok" @click="open = false">OK</button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.y-tp {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.y-tp__label {
  color: var(--text);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.y-tp__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  height: 44px;
  padding: 0 14px;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 13.5px;
  text-align: left;
  transition: border-color 140ms var(--ease-out);
}

.y-tp--sm .y-tp__trigger {
  height: 36px;
  padding: 0 12px;
  font-size: 12.5px;
}

.y-tp__trigger:hover:not(:disabled),
.y-tp__trigger.is-open {
  border-color: var(--accent);
}

.y-tp.is-disabled .y-tp__trigger {
  opacity: 0.55;
  cursor: not-allowed;
}

.y-tp__value.is-placeholder {
  color: var(--text-3);
  font-family: var(--font-ui);
}

.y-tp__clear {
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  color: var(--text-3);
  background: var(--surface-2);
  border-radius: 999px;
  font-size: 13px;
  line-height: 1;
}

.y-tp__caret {
  width: 6px;
  height: 6px;
  border-right: 1.5px solid var(--text-3);
  border-bottom: 1.5px solid var(--text-3);
  transform: translateY(-1.5px) rotate(45deg);
}

.y-tp__panel {
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
}

.y-tp__cols {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  height: 184px;
}

.y-tp__cols.has-sec {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.y-tp__col {
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow-y: auto;
  padding: 6px;
}

.y-tp__col + .y-tp__col {
  border-left: 1px solid var(--hairline);
}

.y-tp__cell {
  flex: none;
  height: 30px;
  color: var(--text-2);
  background: transparent;
  border: 0;
  border-radius: 7px;
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
}

.y-tp__cell:hover {
  background: var(--surface-2);
}

.y-tp__cell.is-active {
  color: #fff;
  background: var(--accent);
  font-weight: 700;
}

.y-tp__foot {
  display: flex;
  justify-content: flex-end;
  padding: 6px 10px;
  border-top: 1px solid var(--border);
}

.y-tp__ok {
  padding: 3px 10px;
  color: var(--accent);
  background: transparent;
  border: 0;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
}

.y-tp__ok:hover {
  background: var(--accent-soft);
}

.y-tp-pop-enter-active,
.y-tp-pop-leave-active {
  transition: opacity 130ms var(--ease-out), transform 130ms var(--ease-out);
}

.y-tp-pop-enter-from,
.y-tp-pop-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>

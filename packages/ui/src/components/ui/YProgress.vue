<script setup>
import { computed, ref } from 'vue'

defineOptions({ name: 'YProgress' })

const props = defineProps({
  value: { type: Number, default: 0 },
  variant: {
    type: String,
    default: 'bar',
    validator: (value) => ['bar', 'ring'].includes(value),
  },
  tone: {
    type: String,
    default: 'accent',
    validator: (value) => ['accent', 'success', 'warning', 'danger'].includes(value),
  },
  label: { type: String, default: '' },
  sublabel: { type: String, default: '' },
  size: { type: Number, default: 108 },
  showValue: { type: Boolean, default: true },
  interactive: { type: Boolean, default: true },
})

const emit = defineEmits(['update:value', 'change'])

const trackRef = ref(null)
const dragging = ref(false)

const clamped = computed(() => {
  const num = Number(props.value)
  if (!Number.isFinite(num)) return 0
  return Math.min(100, Math.max(0, Math.round(num)))
})

const toneColor = computed(() => {
  const map = {
    accent: 'var(--accent)',
    success: 'var(--green)',
    warning: 'var(--amber)',
    danger: 'var(--red)',
  }
  return map[props.tone] || map.accent
})

const ringStyle = computed(() => ({
  '--progress': clamped.value,
  '--ring-color': toneColor.value,
  width: `${props.size}px`,
  height: `${props.size}px`,
}))

const ringInset = computed(() => Math.max(5, Math.round(props.size * 0.065)))
const valueFontSize = computed(() => Math.max(16, Math.round(props.size * 0.24)))

function calcValue(clientX) {
  const el = trackRef.value
  if (!el) return clamped.value
  const rect = el.getBoundingClientRect()
  if (rect.width <= 0) return clamped.value
  const ratio = (clientX - rect.left) / rect.width
  return Math.min(100, Math.max(0, Math.round(ratio * 100)))
}

function updateValue(next, commit = false) {
  emit('update:value', next)
  if (commit) emit('change', next)
}

function onPointerDown(event) {
  if (!props.interactive || event.button !== 0) return
  event.preventDefault()
  const el = trackRef.value
  el?.setPointerCapture?.(event.pointerId)
  el?.focus({ preventScroll: true })
  dragging.value = true
  updateValue(calcValue(event.clientX), false)
}

function onPointerMove(event) {
  if (!dragging.value) return
  updateValue(calcValue(event.clientX), false)
}

function onPointerUp(event) {
  if (!dragging.value) return
  dragging.value = false
  const next = calcValue(event.clientX)
  updateValue(next, true)
  trackRef.value?.releasePointerCapture?.(event.pointerId)
}

function onKeydown(event) {
  if (!props.interactive) return
  const step = event.shiftKey ? 10 : 5
  let next = null

  if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = Math.min(100, clamped.value + step)
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = Math.max(0, clamped.value - step)
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = 100
  else return

  event.preventDefault()
  updateValue(next, true)
}
</script>

<template>
  <div
    v-if="variant === 'ring'"
    class="y-progress-ring"
    :style="ringStyle"
    role="progressbar"
    :aria-valuenow="clamped"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-label="label || sublabel || 'Progress'"
  >
    <span class="y-progress-ring__inner" :style="{ inset: `${ringInset}px` }"></span>
    <div v-if="showValue || sublabel" class="y-progress-ring__center">
      <strong v-if="showValue" :style="{ fontSize: `${valueFontSize}px` }">
        {{ clamped }}<span>%</span>
      </strong>
      <small v-if="sublabel">{{ sublabel }}</small>
    </div>
  </div>

  <div v-else class="y-progress-bar">
    <div v-if="label || showValue" class="y-progress-bar__head">
      <span v-if="label" class="y-progress-bar__label">{{ label }}</span>
      <span v-else></span>
      <span v-if="showValue" class="y-progress-bar__value">{{ clamped }}%</span>
    </div>

    <div
      ref="trackRef"
      class="y-progress-bar__track"
      :class="{ 'is-interactive': interactive, 'is-dragging': dragging }"
      :role="interactive ? 'slider' : 'progressbar'"
      :tabindex="interactive ? 0 : undefined"
      :aria-valuenow="clamped"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-label="label || 'Progress'"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @keydown="onKeydown"
    >
      <span
        class="y-progress-bar__fill"
        :style="{ width: `${clamped}%`, background: toneColor }"
      >
        <span class="y-progress-bar__thumb" aria-hidden="true"></span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.y-progress-ring {
  --progress: 0;
  --ring-color: var(--accent);

  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  background: conic-gradient(var(--ring-color) calc(var(--progress) * 1%), var(--surface-3) 0);
  border-radius: 50%;
}

.y-progress-ring__inner {
  position: absolute;
  background: var(--surface);
  border-radius: 50%;
}

.y-progress-ring__center {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: var(--text);
}

.y-progress-ring__center strong {
  font-family: var(--font-ui);
  font-weight: 760;
  line-height: 1;
  letter-spacing: -0.035em;
}

.y-progress-ring__center strong span {
  margin-left: 1px;
  font-size: 0.46em;
  font-weight: 600;
  opacity: 0.7;
}

.y-progress-ring__center small {
  margin-top: 4px;
  color: var(--text-3);
  font-size: 10px;
  font-weight: 400;
  line-height: 1.2;
  white-space: nowrap;
}

/* ---------- 粗胶囊可拖动进度条 ---------- */
.y-progress-bar {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  width: 100%;
}

.y-progress-bar__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.y-progress-bar__label {
  color: var(--text-2);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.4;
}

.y-progress-bar__value {
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 650;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
}

.y-progress-bar__track {
  position: relative;
  width: 100%;
  height: 28px;
  overflow: hidden;
  background: var(--surface-2);
  border-radius: var(--radius-pill);
  user-select: none;
  touch-action: none;
}

.y-progress-bar__track.is-interactive {
  cursor: pointer;
}

.y-progress-bar__track.is-dragging {
  cursor: grabbing;
}

.y-progress-bar__track:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}

.y-progress-bar__fill {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  height: 100%;
  min-width: 28px;
  padding: 4px;
  border-radius: var(--radius-pill);
}

.y-progress-bar__thumb {
  display: block;
  flex: none;
  width: 20px;
  height: 20px;
  background: #ffffff;
  border-radius: 50%;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.14);
}
</style>

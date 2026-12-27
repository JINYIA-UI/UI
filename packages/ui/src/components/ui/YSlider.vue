<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'

defineOptions({ name: 'YSlider' })

const props = defineProps({
  modelValue: { type: Number, default: 0 },
  min: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  step: { type: Number, default: 1 },
  label: { type: String, default: '' },
  showValue: { type: Boolean, default: true },
  disabled: Boolean,
})

const emit = defineEmits(['update:modelValue', 'change'])

const trackRef = ref(null)
const dragging = ref(false)
const dragRatio = ref(null)

let cachedRect = null
let activePointerId = null
let pendingClientX = 0
let rafId = 0
let lastEmitted = props.modelValue

const modelRatio = computed(() => {
  const span = Math.max(0.0001, props.max - props.min)
  return Math.max(0, Math.min(1, (props.modelValue - props.min) / span))
})

const visualRatio = computed(() => (dragRatio.value !== null ? dragRatio.value : modelRatio.value))

const fillStyle = computed(() => {
  const r = visualRatio.value
  return {
    transform: `translate3d(calc(${(r - 1) * 100}% + ${(1 - r) * 28}px), 0, 0)`,
  }
})

function clampAndStep(raw) {
  const stepped = Math.round((raw - props.min) / props.step) * props.step + props.min
  const clamped = Math.max(props.min, Math.min(props.max, stepped))
  const decimals = (String(props.step).split('.')[1] || '').length
  return Number(clamped.toFixed(decimals))
}

function calcRatio(clientX) {
  const rect = cachedRect || trackRef.value?.getBoundingClientRect()
  if (!rect) return modelRatio.value
  const usable = Math.max(1, rect.width - 28)
  return Math.max(0, Math.min(1, (clientX - rect.left - 14) / usable))
}

function applyClientX(clientX, isCommit = false) {
  if (props.disabled) return
  const ratio = calcRatio(clientX)
  const next = clampAndStep(props.min + ratio * (props.max - props.min))

  if (!isCommit) {
    dragRatio.value = ratio
    if (next !== lastEmitted) {
      lastEmitted = next
      emit('update:modelValue', next)
    }
    return
  }

  dragRatio.value = null
  if (next !== lastEmitted || next !== props.modelValue) {
    lastEmitted = next
    emit('update:modelValue', next)
  }
  emit('change', next)
}

function onPointerDown(e) {
  if (props.disabled) return
  if (e.pointerType === 'mouse' && e.button !== 0) return
  e.preventDefault()
  const el = trackRef.value
  cachedRect = el?.getBoundingClientRect() || null
  activePointerId = e.pointerId
  lastEmitted = props.modelValue
  dragging.value = true
  el?.setPointerCapture?.(e.pointerId)
  el?.focus?.({ preventScroll: true })
  applyClientX(e.clientX, false)
}

function onPointerMove(e) {
  if (!dragging.value) return
  if (activePointerId !== null && e.pointerId !== activePointerId) return
  pendingClientX = e.clientX
  if (!rafId) {
    rafId = requestAnimationFrame(() => {
      rafId = 0
      if (dragging.value) applyClientX(pendingClientX, false)
    })
  }
}

function finishDrag(e, shouldCommit) {
  if (!dragging.value) return
  if (rafId) {
    cancelAnimationFrame(rafId)
    rafId = 0
  }
  const pointerId = activePointerId
  dragging.value = false
  activePointerId = null

  const el = trackRef.value
  if (pointerId !== null && el?.hasPointerCapture?.(pointerId)) {
    el.releasePointerCapture(pointerId)
  }

  if (shouldCommit && typeof e?.clientX === 'number') {
    applyClientX(e.clientX, true)
  } else {
    dragRatio.value = null
  }
  cachedRect = null
}

function onPointerUp(e) {
  finishDrag(e, true)
}

function onPointerCancel(e) {
  finishDrag(e, false)
}

function onKeydown(e) {
  if (props.disabled) return
  let delta = 0
  if (e.key === 'ArrowRight' || e.key === 'ArrowUp') delta = props.step
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') delta = -props.step
  else if (e.key === 'Home') {
    e.preventDefault()
    lastEmitted = props.min
    emit('update:modelValue', props.min)
    emit('change', props.min)
    return
  } else if (e.key === 'End') {
    e.preventDefault()
    lastEmitted = props.max
    emit('update:modelValue', props.max)
    emit('change', props.max)
    return
  } else return
  e.preventDefault()
  const next = clampAndStep(props.modelValue + delta)
  lastEmitted = next
  emit('update:modelValue', next)
  emit('change', next)
}

onBeforeUnmount(() => {
  if (rafId) {
    cancelAnimationFrame(rafId)
    rafId = 0
  }
})
</script>

<template>
  <div class="y-slider" :class="{ 'is-disabled': disabled }">
    <div v-if="label || showValue" class="y-slider__head">
      <span v-if="label" class="y-slider__label">{{ label }}</span>
      <span v-if="showValue" class="y-slider__value">{{ modelValue }}</span>
    </div>

    <div
      ref="trackRef"
      class="y-slider__track"
      :class="{ 'is-dragging': dragging }"
      role="slider"
      :tabindex="disabled ? -1 : 0"
      :aria-valuemin="min"
      :aria-valuemax="max"
      :aria-valuenow="modelValue"
      :aria-label="label || 'Slider'"
      :aria-disabled="disabled ? 'true' : undefined"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerCancel"
      @lostpointercapture="onPointerCancel"
      @keydown="onKeydown"
    >
      <span class="y-slider__fill" :style="fillStyle">
        <span class="y-slider__thumb" aria-hidden="true"></span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.y-slider {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

.y-slider.is-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.y-slider__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.y-slider__label {
  color: var(--text);
  font-size: 13px;
  font-weight: 600;
}

.y-slider__value {
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.y-slider__track {
  position: relative;
  width: 100%;
  height: 28px;
  overflow: hidden;
  background: var(--surface-2);
  border-radius: var(--radius-pill, 999px);
  user-select: none;
  touch-action: none;
  cursor: pointer;
  contain: layout paint style;
}

.y-slider__track.is-dragging {
  cursor: grabbing;
}

.y-slider__track:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}

.y-slider.is-disabled .y-slider__track {
  cursor: not-allowed;
}

.y-slider__fill {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 4px;
  background: var(--accent);
  border-radius: var(--radius-pill, 999px);
  will-change: transform;
}

.y-slider__thumb {
  display: block;
  flex: none;
  width: 20px;
  height: 20px;
  background: #ffffff;
  border-radius: 50%;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.14);
}
</style>

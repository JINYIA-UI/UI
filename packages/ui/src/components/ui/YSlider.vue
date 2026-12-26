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

const pct = computed(() => {
  const span = Math.max(0.0001, props.max - props.min)
  return Math.max(0, Math.min(100, ((props.modelValue - props.min) / span) * 100))
})

function clampAndStep(raw) {
  const stepped = Math.round((raw - props.min) / props.step) * props.step + props.min
  const clamped = Math.max(props.min, Math.min(props.max, stepped))
  const decimals = (String(props.step).split('.')[1] || '').length
  return Number(clamped.toFixed(decimals))
}

function updateFromClientX(clientX, isCommit = false) {
  if (!trackRef.value || props.disabled) return
  const rect = trackRef.value.getBoundingClientRect()
  const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)))
  const next = clampAndStep(props.min + ratio * (props.max - props.min))
  emit('update:modelValue', next)
  if (isCommit) emit('change', next)
}

function onPointerDown(e) {
  if (props.disabled) return
  dragging.value = true
  updateFromClientX(e.clientX, false)
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
}

function onPointerMove(e) {
  if (!dragging.value) return
  updateFromClientX(e.clientX, false)
}

function onPointerUp(e) {
  if (!dragging.value) return
  dragging.value = false
  updateFromClientX(e.clientX, true)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
}

function onKeydown(e) {
  if (props.disabled) return
  let delta = 0
  if (e.key === 'ArrowRight' || e.key === 'ArrowUp') delta = props.step
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') delta = -props.step
  else if (e.key === 'Home') {
    e.preventDefault()
    emit('update:modelValue', props.min)
    emit('change', props.min)
    return
  } else if (e.key === 'End') {
    e.preventDefault()
    emit('update:modelValue', props.max)
    emit('change', props.max)
    return
  } else return
  e.preventDefault()
  const next = clampAndStep(props.modelValue + delta)
  emit('update:modelValue', next)
  emit('change', next)
}

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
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
      role="slider"
      :tabindex="disabled ? -1 : 0"
      :aria-valuemin="min"
      :aria-valuemax="max"
      :aria-valuenow="modelValue"
      :aria-label="label || 'Slider'"
      :aria-disabled="disabled ? 'true' : undefined"
      @pointerdown="onPointerDown"
      @keydown="onKeydown"
    >
      <div class="y-slider__rail">
        <div class="y-slider__fill" :style="{ width: `${pct}%` }"></div>
      </div>
      <div class="y-slider__thumb" :class="{ 'is-dragging': dragging }" :style="{ left: `${pct}%` }"></div>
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
  display: flex;
  align-items: center;
  height: 22px;
  cursor: pointer;
  touch-action: none;
  outline: none;
}

.y-slider.is-disabled .y-slider__track {
  cursor: not-allowed;
}

.y-slider__rail {
  position: relative;
  width: 100%;
  height: 6px;
  overflow: hidden;
  background: var(--surface-2);
  border-radius: 999px;
}

.y-slider__fill {
  height: 100%;
  background: var(--accent);
  border-radius: 999px;
}

.y-slider__thumb {
  position: absolute;
  top: 50%;
  width: 16px;
  height: 16px;
  background: var(--surface);
  border: 2px solid var(--accent);
  border-radius: 999px;
  transform: translate(-50%, -50%);
  transition: transform 120ms var(--ease-out);
}

.y-slider__thumb.is-dragging,
.y-slider__track:focus-visible .y-slider__thumb {
  transform: translate(-50%, -50%) scale(1.15);
  box-shadow: 0 0 0 4px var(--accent-soft);
}
</style>

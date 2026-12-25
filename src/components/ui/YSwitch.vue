<script setup>
defineOptions({ name: 'YSwitch' })

const props = defineProps({
  modelValue: Boolean,
  label: { type: String, default: '' },
  ariaLabel: { type: String, default: '' },
  showLabel: Boolean,
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md'].includes(value),
  },
  disabled: Boolean,
})

const emit = defineEmits(['update:modelValue', 'change'])

function toggle() {
  if (props.disabled) return
  const next = !props.modelValue
  emit('update:modelValue', next)
  emit('change', next)
}
</script>

<template>
  <div
    class="y-switch"
    :class="[`y-switch--${size}`, { 'is-disabled': disabled, 'is-on': modelValue }]"
  >
    <button
      type="button"
      class="y-switch__control"
      role="switch"
      :aria-checked="modelValue"
      :aria-label="ariaLabel || label || '开关'"
      :disabled="disabled"
      @click="toggle"
    >
      <span class="y-switch__track" aria-hidden="true">
        <span class="y-switch__thumb"></span>
      </span>
    </button>
    <span
      v-if="showLabel && label"
      class="y-switch__label"
      @click="toggle"
    >
      {{ label }}
    </span>
  </div>
</template>

<style scoped>
.y-switch {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.y-switch__control {
  display: inline-flex;
  padding: 0;
  background: none;
  border: 0;
  border-radius: var(--radius-pill);
  cursor: pointer;
}

.y-switch__control:focus-visible {
  outline-offset: 4px;
}

.y-switch__track {
  position: relative;
  display: block;
  width: 48px;
  height: 29px;
  background: var(--surface-3);
  border-radius: var(--radius-pill);
}

.y-switch__thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 23px;
  height: 23px;
  background: #ffffff;
  border-radius: 50%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
}

.y-switch--sm .y-switch__track {
  width: 40px;
  height: 24px;
}

.y-switch--sm .y-switch__thumb {
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
}

.y-switch__control:hover:not(:disabled) .y-switch__track {
  background: var(--border-strong);
}

.y-switch.is-on .y-switch__track {
  background: var(--accent);
}

.y-switch.is-on .y-switch__control:hover:not(:disabled) .y-switch__track {
  background: var(--accent-hover);
}

.y-switch.is-on .y-switch__thumb {
  transform: translateX(19px);
}

.y-switch--sm.is-on .y-switch__thumb {
  transform: translateX(16px);
}

.y-switch.is-disabled {
  opacity: 0.45;
}

.y-switch.is-disabled .y-switch__control,
.y-switch.is-disabled .y-switch__label {
  cursor: not-allowed;
}

.y-switch__label {
  color: var(--text-2);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  user-select: none;
}
</style>

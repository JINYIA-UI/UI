<script setup>
defineOptions({ name: 'YCheckbox' })

const props = defineProps({
  modelValue: Boolean,
  label: { type: String, default: '' },
  description: { type: String, default: '' },
  ariaLabel: { type: String, default: '' },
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
  <label
    class="y-checkbox"
    :class="{ 'is-checked': modelValue, 'is-disabled': disabled }"
  >
    <input
      type="checkbox"
      class="y-checkbox__native"
      :checked="modelValue"
      :disabled="disabled"
      :aria-label="label ? undefined : ariaLabel || '复选框'"
      @change="toggle"
    />
    <span class="y-checkbox__box" aria-hidden="true">
      <span v-if="modelValue" class="y-checkbox__tick"></span>
    </span>
    <span v-if="label || description || $slots.default" class="y-checkbox__copy">
      <span v-if="label || $slots.default" class="y-checkbox__label">
        <slot>{{ label }}</slot>
      </span>
      <span v-if="description" class="y-checkbox__desc">{{ description }}</span>
    </span>
  </label>
</template>

<style scoped>
.y-checkbox {
  display: inline-flex;
  align-items: flex-start;
  gap: 9px;
  min-width: 0;
  cursor: pointer;
  user-select: none;
}

.y-checkbox__native {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.y-checkbox__box {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 18px;
  height: 18px;
  margin-top: 1px;
  background: var(--surface-2);
  border: 1.5px solid var(--border-strong);
  border-radius: 6px;
  transition: background-color 150ms var(--ease-out), border-color 150ms var(--ease-out), transform 100ms var(--ease-out);
}

.y-checkbox:active:not(.is-disabled) .y-checkbox__box {
  transform: scale(0.92);
}

.y-checkbox:hover:not(.is-disabled) .y-checkbox__box {
  border-color: var(--accent);
}

.y-checkbox.is-checked .y-checkbox__box {
  background: var(--accent);
  border-color: var(--accent);
}

.y-checkbox__native:focus-visible + .y-checkbox__box {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}

.y-checkbox__tick {
  width: 5px;
  height: 9px;
  border-right: 2px solid #ffffff;
  border-bottom: 2px solid #ffffff;
  transform: translateY(-1px) rotate(42deg);
  animation: y-check-pop 180ms var(--ease-out);
}

.y-checkbox__copy {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
}

.y-checkbox__label {
  color: var(--text);
  font-size: 13px;
  font-weight: 550;
  line-height: 1.45;
}

.y-checkbox__desc {
  color: var(--text-3);
  font-size: 11.5px;
  line-height: 1.55;
}

.y-checkbox.is-disabled {
  opacity: 0.48;
  cursor: not-allowed;
}
</style>

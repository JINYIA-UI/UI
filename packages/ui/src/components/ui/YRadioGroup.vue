<script>
let radioSequence = 0
</script>

<script setup>
import { computed } from 'vue'

defineOptions({ name: 'YRadioGroup' })

const groupName = `y-radio-${++radioSequence}`

const props = defineProps({
  modelValue: { type: [String, Number], default: '' },
  options: { type: Array, default: () => [] },
  label: { type: String, default: '' },
  direction: {
    type: String,
    default: 'vertical',
    validator: (value) => ['vertical', 'horizontal'].includes(value),
  },
  disabled: Boolean,
})

const emit = defineEmits(['update:modelValue', 'change'])

const normalized = computed(() =>
  props.options.map((opt) =>
    typeof opt === 'object' && opt !== null ? opt : { value: opt, label: String(opt) },
  ),
)

function select(option) {
  if (props.disabled || option.disabled || option.value === props.modelValue) return
  emit('update:modelValue', option.value)
  emit('change', option.value)
}
</script>

<template>
  <fieldset
    class="y-radio-group"
    :class="[`y-radio-group--${direction}`, { 'is-disabled': disabled }]"
    :disabled="disabled"
  >
    <legend v-if="label" class="y-radio-group__legend">{{ label }}</legend>

    <div class="y-radio-group__list" role="radiogroup">
      <label
        v-for="opt in normalized"
        :key="opt.value"
        class="y-radio"
        :class="{ 'is-checked': opt.value === modelValue, 'is-disabled': disabled || opt.disabled }"
      >
        <input
          type="radio"
          class="y-radio__native"
          :name="groupName"
          :value="opt.value"
          :checked="opt.value === modelValue"
          :disabled="disabled || opt.disabled"
          @change="select(opt)"
        />
        <span class="y-radio__ring" aria-hidden="true"></span>
        <span class="y-radio__copy">
          <span class="y-radio__label">{{ opt.label }}</span>
          <span v-if="opt.note" class="y-radio__note">{{ opt.note }}</span>
        </span>
      </label>
    </div>
  </fieldset>
</template>

<style scoped>
.y-radio-group {
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
}

.y-radio-group__legend {
  margin-bottom: 8px;
  padding: 0;
  color: var(--text-2);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
}

.y-radio-group__list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.y-radio-group--horizontal .y-radio-group__list {
  flex-direction: row;
  flex-wrap: wrap;
  gap: 12px 20px;
}

.y-radio {
  display: inline-flex;
  align-items: flex-start;
  gap: 9px;
  cursor: pointer;
  user-select: none;
}

.y-radio__native {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}

.y-radio__ring {
  position: relative;
  flex: none;
  width: 18px;
  height: 18px;
  margin-top: 1px;
  background: var(--surface);
  border: 1.5px solid var(--border-strong);
  border-radius: 50%;
  transition: border-color 150ms var(--ease-out), border-width 150ms var(--ease-out), background-color 150ms var(--ease-out);
}

.y-radio:hover:not(.is-disabled) .y-radio__ring {
  border-color: var(--accent);
}

.y-radio.is-checked .y-radio__ring {
  border: 5px solid var(--accent);
  background: #ffffff;
}

.y-radio__native:focus-visible + .y-radio__ring {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}

.y-radio__copy {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.y-radio__label {
  color: var(--text);
  font-size: 13px;
  font-weight: 550;
  line-height: 1.45;
}

.y-radio__note {
  color: var(--text-3);
  font-size: 11.5px;
  line-height: 1.5;
}

.y-radio.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
</style>

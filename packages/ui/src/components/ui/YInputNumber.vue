<script>
let inputNumberSequence = 0
</script>

<script setup>
import { computed, ref, watch } from 'vue'

defineOptions({ name: 'YInputNumber' })

const uid = `y-input-number-${++inputNumberSequence}`
const model = defineModel({ type: Number, default: 0 })
const inputRef = ref(null)

const props = defineProps({
  label: { type: String, default: '' },
  hint: { type: String, default: '' },
  error: { type: String, default: '' },
  min: { type: Number, default: -Infinity },
  max: { type: Number, default: Infinity },
  step: { type: Number, default: 1 },
  precision: { type: Number, default: undefined },
  prefix: { type: String, default: '' },
  suffix: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md'].includes(value),
  },
  disabled: Boolean,
  readonly: Boolean,
  required: Boolean,
})

const emit = defineEmits(['change', 'focus', 'blur'])

const hintId = `${uid}-hint`
const errorId = `${uid}-error`
const focused = ref(false)

const describedBy = computed(() => {
  if (props.error) return errorId
  if (props.hint) return hintId
  return undefined
})

const inferredPrecision = computed(() => {
  if (typeof props.precision === 'number' && props.precision >= 0) {
    return props.precision
  }
  const stepStr = String(props.step)
  const dotIndex = stepStr.indexOf('.')
  return dotIndex === -1 ? 0 : stepStr.length - dotIndex - 1
})

const atMin = computed(() => Number(model.value) <= props.min)
const atMax = computed(() => Number(model.value) >= props.max)
const canDec = computed(() => !props.disabled && !props.readonly && !atMin.value)
const canInc = computed(() => !props.disabled && !props.readonly && !atMax.value)

function clamp(val) {
  let num = Number(val)
  if (!Number.isFinite(num)) num = Number.isFinite(props.min) ? props.min : 0
  if (num < props.min) num = props.min
  if (num > props.max) num = props.max
  const p = inferredPrecision.value
  return p > 0 ? Number(num.toFixed(p)) : Math.round(num * 1e6) / 1e6
}

function formatValue(val) {
  if (!Number.isFinite(val)) return ''
  const p = inferredPrecision.value
  return p > 0 ? Number(val).toFixed(p) : String(val)
}

const draft = ref(formatValue(model.value))

watch(model, (val) => {
  if (!focused.value) {
    draft.value = formatValue(val)
  }
})

watch(inferredPrecision, () => {
  if (!focused.value) {
    draft.value = formatValue(model.value)
  }
})

function commit(val) {
  const next = clamp(val)
  const prev = model.value
  model.value = next
  draft.value = formatValue(next)
  if (next !== prev) emit('change', next)
}

function stepBy(dir) {
  if (props.disabled || props.readonly) return
  const base = Number.isFinite(Number(draft.value)) && draft.value !== '' ? Number(draft.value) : Number(model.value) || 0
  commit(base + dir * props.step)
}

function onInput(event) {
  draft.value = event.target.value
  const trimmed = draft.value.trim()
  if (trimmed === '' || trimmed === '-' || trimmed === '.') return
  const parsed = Number(trimmed)
  if (Number.isFinite(parsed) && parsed >= props.min && parsed <= props.max) {
    model.value = parsed
  }
}

function onFocus(event) {
  focused.value = true
  emit('focus', event)
}

function onBlur(event) {
  focused.value = false
  const trimmed = draft.value.trim()
  if (trimmed === '') {
    draft.value = formatValue(model.value)
  } else {
    const parsed = Number(trimmed)
    commit(Number.isFinite(parsed) ? parsed : model.value)
  }
  emit('blur', event)
}

function onKeydown(event) {
  if (event.key === 'ArrowUp') {
    event.preventDefault()
    stepBy(1)
  } else if (event.key === 'ArrowDown') {
    event.preventDefault()
    stepBy(-1)
  } else if (event.key === 'Enter') {
    const parsed = Number(draft.value.trim())
    commit(Number.isFinite(parsed) ? parsed : model.value)
  }
}

function focus() {
  inputRef.value?.focus()
}

defineExpose({ focus, inputRef })
</script>

<template>
  <div
    class="y-num"
    :class="[`y-num--${size}`, { 'is-invalid': !!error, 'is-disabled': disabled }]"
  >
    <label v-if="label" class="y-num__label" :for="uid">
      <span>{{ label }}</span>
      <span v-if="required" class="y-num__required" aria-hidden="true">*</span>
    </label>

    <div class="y-num__track">
      <button
        type="button"
        class="y-num__btn"
        :disabled="!canDec"
        aria-label="Decrease value"
        @mousedown.prevent
        @click="stepBy(-1)"
      >
        −
      </button>

      <div class="y-num__center">
        <span v-if="prefix" class="y-num__affix">{{ prefix }}</span>
        <input
          :id="uid"
          ref="inputRef"
          class="y-num__field"
          type="text"
          inputmode="decimal"
          role="spinbutton"
          :value="draft"
          :placeholder="placeholder"
          :disabled="disabled"
          :readonly="readonly"
          :required="required"
          :aria-valuenow="model"
          :aria-valuemin="Number.isFinite(min) ? min : undefined"
          :aria-valuemax="Number.isFinite(max) ? max : undefined"
          :aria-invalid="error ? 'true' : undefined"
          :aria-describedby="describedBy"
          @input="onInput"
          @focus="onFocus"
          @blur="onBlur"
          @keydown="onKeydown"
        />
        <span v-if="suffix" class="y-num__affix">{{ suffix }}</span>
      </div>

      <button
        type="button"
        class="y-num__btn"
        :disabled="!canInc"
        aria-label="Increase value"
        @mousedown.prevent
        @click="stepBy(1)"
      >
        +
      </button>
    </div>

    <p v-if="error" :id="errorId" class="y-num__note y-num__note--error" role="alert">
      {{ error }}
    </p>
    <p v-else-if="hint" :id="hintId" class="y-num__note">{{ hint }}</p>
  </div>
</template>

<style scoped>
.y-num {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.y-num__label {
  display: flex;
  align-items: baseline;
  gap: 4px;
  width: fit-content;
  margin-bottom: 7px;
  padding: 0 2px;
  color: var(--text-2);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
}

.y-num__required {
  color: var(--red);
  font-size: 12.5px;
}

.y-num__track {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 46px;
  padding: 5px;
  background: var(--surface-2);
  border-radius: var(--radius-md);
  transition: background-color 150ms var(--ease-out), box-shadow 150ms var(--ease-out);
}

.y-num--sm .y-num__track {
  height: 38px;
  padding: 4px;
}

.y-num__track:focus-within {
  background: var(--surface);
  box-shadow: 0 0 0 2px var(--accent-ring);
}

.y-num.is-invalid .y-num__track {
  background: var(--red-soft);
  box-shadow: 0 0 0 2px var(--red);
}

.y-num.is-invalid .y-num__track:focus-within {
  background: var(--surface);
  box-shadow: 0 0 0 2px var(--red);
}

.y-num__btn {
  display: grid;
  flex: none;
  place-items: center;
  width: 36px;
  height: 100%;
  padding: 0;
  color: var(--accent);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  font-family: var(--font-ui);
  font-size: 18px;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;
  transition: color 150ms var(--ease-out), background-color 150ms var(--ease-out), border-color 150ms var(--ease-out), transform 100ms var(--ease-out);
}

.y-num__btn:active:not(:disabled) {
  transform: scale(0.95);
}

.y-num--sm .y-num__btn {
  width: 30px;
  border-radius: var(--radius-xs);
  font-size: 16px;
}

.y-num__btn:hover:not(:disabled) {
  color: var(--accent-hover);
  background: var(--accent-soft);
  border-color: transparent;
}

.y-num__btn:disabled {
  color: var(--text-3);
  opacity: 0.48;
  box-shadow: none;
  cursor: not-allowed;
}

.y-num__center {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-width: 0;
  height: 100%;
  padding: 0 4px;
}

.y-num__affix {
  flex: none;
  color: var(--text-3);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1;
}

.y-num__field {
  flex: 1 1 auto;
  width: 100%;
  min-width: 36px;
  height: 100%;
  padding: 0;
  color: var(--text);
  background: transparent;
  border: 0;
  outline: 0;
  font-family: var(--font-ui);
  font-size: 14px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  text-align: center;
}

.y-num--sm .y-num__field {
  font-size: 13px;
}

.y-num__field::placeholder {
  color: var(--text-3);
  font-weight: 500;
}

.y-num__field:focus-visible {
  outline: none;
}

.y-num.is-disabled {
  opacity: 0.52;
}

.y-num__field:disabled {
  cursor: not-allowed;
}

.y-num__note {
  max-width: 62ch;
  margin-top: 7px;
  padding-left: 3px;
  color: var(--text-3);
  font-size: 11px;
  line-height: 1.6;
}

.y-num__note--error {
  color: var(--red);
  font-weight: 600;
}
</style>

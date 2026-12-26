<script>
let inputSequence = 0
</script>

<script setup>
import { computed, ref } from 'vue'

defineOptions({ name: 'YInput' })

const uid = `y-input-${++inputSequence}`
const model = defineModel({ type: String, default: '' })
const inputRef = ref(null)

const props = defineProps({
  label: { type: String, default: '' },
  hint: { type: String, default: '' },
  error: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  type: { type: String, default: 'text' },
  name: { type: String, default: '' },
  autocomplete: { type: String, default: 'off' },
  maxlength: { type: [String, Number], default: undefined },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md'].includes(value),
  },
  clearable: Boolean,
  showCount: Boolean,
  readonly: Boolean,
  disabled: Boolean,
  required: Boolean,
  autofocus: Boolean,
})

const emit = defineEmits(['blur', 'focus', 'enter', 'clear'])

const hintId = `${uid}-hint`
const errorId = `${uid}-error`

const describedBy = computed(() => {
  if (props.error) return errorId
  if (props.hint) return hintId
  return undefined
})

const noteId = computed(() => (props.error ? errorId : hintId))

const canClear = computed(
  () => props.clearable && !props.disabled && !props.readonly && String(model.value).length > 0,
)

const countText = computed(() => {
  if (!props.showCount || props.maxlength === undefined || props.maxlength === '') return ''
  return `${String(model.value).length} / ${props.maxlength}`
})

function focus() {
  inputRef.value?.focus()
}

function blur() {
  inputRef.value?.blur()
}

function select() {
  inputRef.value?.select()
}

function onClear() {
  model.value = ''
  emit('clear')
  focus()
}

defineExpose({ focus, blur, select, inputRef })
</script>

<template>
  <div
    class="y-input"
    :class="[`y-input--${size}`, { 'is-invalid': !!error, 'is-disabled': disabled }]"
  >
    <div v-if="label || countText" class="y-input__head">
      <label v-if="label" class="y-input__label" :for="uid">
        <span>{{ label }}</span>
        <span v-if="required" class="y-input__required" aria-hidden="true">*</span>
      </label>
      <span v-else></span>
      <span v-if="countText" class="y-input__count">{{ countText }}</span>
    </div>

    <div class="y-input__box">
      <span v-if="$slots.prefix" class="y-input__affix y-input__affix--prefix">
        <slot name="prefix" />
      </span>

      <input
        :id="uid"
        ref="inputRef"
        v-model="model"
        class="y-input__field"
        :type="type"
        :name="name || uid"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :maxlength="maxlength"
        :readonly="readonly"
        :disabled="disabled"
        :required="required"
        :data-autofocus="autofocus ? 'true' : undefined"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="describedBy"
        @focus="$emit('focus', $event)"
        @blur="$emit('blur', $event)"
        @keyup.enter="$emit('enter', $event)"
      />

      <button
        v-if="canClear"
        type="button"
        class="y-input__clear"
        aria-label="清空输入"
        @mousedown.prevent
        @click="onClear"
      >
        <span aria-hidden="true">×</span>
      </button>

      <span v-if="$slots.suffix" class="y-input__affix y-input__affix--suffix">
        <slot name="suffix" />
      </span>
    </div>

    <p v-if="error" :id="noteId" class="y-input__note y-input__note--error" role="alert">
      {{ error }}
    </p>
    <p v-else-if="hint" :id="noteId" class="y-input__note">{{ hint }}</p>
  </div>
</template>

<style scoped>
.y-input {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.y-input__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 7px;
  padding: 0 2px;
}

.y-input__label {
  display: flex;
  align-items: baseline;
  gap: 4px;
  width: fit-content;
  color: var(--text-2);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
}

.y-input__required {
  color: var(--red);
  font-size: 12.5px;
}

.y-input__count {
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 10.5px;
  line-height: 1.4;
  white-space: nowrap;
}

.y-input__box {
  display: flex;
  align-items: center;
  min-width: 0;
  height: 46px;
  padding: 0 12px 0 15px;
  background: var(--surface-2);
  border-radius: var(--radius-md);
  transition: background-color 150ms var(--ease-out), box-shadow 150ms var(--ease-out);
}

.y-input--sm .y-input__box {
  height: 38px;
  padding: 0 10px 0 12px;
}

.y-input__box:hover {
  background: var(--surface-3);
}

.y-input__box:focus-within {
  background: var(--surface);
  box-shadow: 0 0 0 2px var(--accent-ring);
}

.y-input.is-invalid .y-input__box {
  background: var(--red-soft);
  box-shadow: 0 0 0 2px var(--red);
}

.y-input.is-invalid .y-input__box:focus-within {
  background: var(--surface);
  box-shadow: 0 0 0 2px var(--red);
}

.y-input__field {
  flex: 1 1 auto;
  width: 100%;
  min-width: 0;
  height: 100%;
  padding: 0;
  color: var(--text);
  background: transparent;
  border: 0;
  outline: 0;
  font-family: var(--font-ui);
  font-size: 13.5px;
  line-height: 1.5;
}

.y-input--sm .y-input__field {
  font-size: 12.5px;
}

.y-input__field::placeholder {
  color: var(--text-3);
}

.y-input__field:focus-visible {
  outline: none;
}

.y-input__affix {
  display: inline-flex;
  flex: none;
  align-items: center;
  color: var(--text-3);
  font-size: 12px;
  white-space: nowrap;
}

.y-input__affix--prefix {
  margin-right: 8px;
}

.y-input__affix--suffix {
  margin-left: 8px;
}

.y-input__clear {
  display: grid;
  flex: none;
  place-items: center;
  width: 22px;
  height: 22px;
  margin-left: 6px;
  padding: 0;
  color: var(--text-3);
  background: var(--surface-3);
  border: 0;
  border-radius: 50%;
  cursor: pointer;
  transition: background-color 150ms var(--ease-out), color 150ms var(--ease-out), transform 100ms var(--ease-out);
}

.y-input__clear:active {
  transform: scale(0.92);
}

.y-input__clear span {
  font-size: 14px;
  line-height: 1;
  transform: translateY(-0.5px);
}

.y-input__clear:hover {
  color: var(--text);
  background: var(--border-strong);
}

.y-input.is-disabled {
  opacity: 0.5;
}

.y-input.is-disabled .y-input__box {
  background: var(--surface-2);
}

.y-input__field:disabled {
  cursor: not-allowed;
}

.y-input__note {
  max-width: 62ch;
  margin-top: 7px;
  padding-left: 3px;
  color: var(--text-3);
  font-size: 11px;
  line-height: 1.6;
}

.y-input__note--error {
  color: var(--red);
  font-weight: 600;
}
</style>

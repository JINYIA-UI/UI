<script>
let textareaSequence = 0
</script>

<script setup>
import { computed } from 'vue'

defineOptions({ name: 'YTextarea' })

const uid = `y-textarea-${++textareaSequence}`
const model = defineModel({ type: String, default: '' })

const props = defineProps({
  label: { type: String, default: '' },
  hint: { type: String, default: '' },
  error: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  rows: { type: Number, default: 3 },
  maxlength: { type: [String, Number], default: undefined },
  showCount: Boolean,
  disabled: Boolean,
  required: Boolean,
})

const hintId = `${uid}-hint`
const errorId = `${uid}-error`

const describedBy = computed(() => {
  if (props.error) return errorId
  if (props.hint) return hintId
  return undefined
})

const countText = computed(() => {
  if (!props.showCount || props.maxlength === undefined || props.maxlength === '') return ''
  return `${String(model.value).length} / ${props.maxlength}`
})
</script>

<template>
  <div class="y-textarea" :class="{ 'is-invalid': !!error, 'is-disabled': disabled }">
    <div v-if="label || countText" class="y-textarea__head">
      <label v-if="label" class="y-textarea__label" :for="uid">
        <span>{{ label }}</span>
        <span v-if="required" class="y-textarea__required" aria-hidden="true">*</span>
      </label>
      <span v-else></span>
      <span v-if="countText" class="y-textarea__count">{{ countText }}</span>
    </div>

    <textarea
      :id="uid"
      v-model="model"
      class="y-textarea__field"
      :rows="rows"
      :placeholder="placeholder"
      :maxlength="maxlength"
      :disabled="disabled"
      :required="required"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="describedBy"
    ></textarea>

    <p v-if="error" :id="errorId" class="y-textarea__note y-textarea__note--error" role="alert">
      {{ error }}
    </p>
    <p v-else-if="hint" :id="hintId" class="y-textarea__note">{{ hint }}</p>
  </div>
</template>

<style scoped>
.y-textarea {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.y-textarea__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 7px;
  padding: 0 2px;
}

.y-textarea__label {
  display: flex;
  align-items: baseline;
  gap: 4px;
  color: var(--text-2);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
}

.y-textarea__required {
  color: var(--red);
}

.y-textarea__count {
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 10.5px;
  white-space: nowrap;
}

.y-textarea__field {
  width: 100%;
  min-height: 84px;
  padding: 12px 14px;
  color: var(--text);
  background: var(--surface-2);
  border: 0;
  border-radius: var(--radius-md);
  outline: 0;
  resize: vertical;
  font-family: var(--font-ui);
  font-size: 13.5px;
  line-height: 1.6;
  transition: background-color 150ms var(--ease-out), box-shadow 150ms var(--ease-out);
}

.y-textarea__field::placeholder {
  color: var(--text-3);
}

.y-textarea__field:hover:not(:disabled) {
  background: var(--surface-3);
}

.y-textarea__field:focus {
  background: var(--surface);
  box-shadow: 0 0 0 2px var(--accent-ring);
}

.y-textarea.is-invalid .y-textarea__field {
  background: var(--red-soft);
  box-shadow: 0 0 0 2px var(--red);
}

.y-textarea.is-invalid .y-textarea__field:focus {
  background: var(--surface);
}

.y-textarea.is-disabled {
  opacity: 0.5;
}

.y-textarea__field:disabled {
  cursor: not-allowed;
}

.y-textarea__note {
  margin-top: 7px;
  padding-left: 3px;
  color: var(--text-3);
  font-size: 11px;
  line-height: 1.6;
}

.y-textarea__note--error {
  color: var(--red);
  font-weight: 600;
}
</style>

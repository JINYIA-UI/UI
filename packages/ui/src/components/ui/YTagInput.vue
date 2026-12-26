<script setup>
import { ref } from 'vue'

defineOptions({ name: 'YTagInput' })

const props = defineProps({
  modelValue: { type: Array, default: () => [] },
  label: { type: String, default: '' },
  placeholder: { type: String, default: '输入后按回车添加...' },
  max: { type: Number, default: 0 },
  disabled: Boolean,
})

const emit = defineEmits(['update:modelValue', 'change'])

const draft = ref('')
const inputRef = ref(null)

function addTag(raw) {
  if (props.disabled) return
  const val = String(raw || '').trim()
  if (!val) return
  if (props.max > 0 && props.modelValue.length >= props.max) return
  if (props.modelValue.includes(val)) {
    draft.value = ''
    return
  }
  const next = [...props.modelValue, val]
  draft.value = ''
  emit('update:modelValue', next)
  emit('change', next)
}

function removeAt(idx) {
  if (props.disabled) return
  const next = props.modelValue.filter((_, i) => i !== idx)
  emit('update:modelValue', next)
  emit('change', next)
}

function onKeydown(e) {
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault()
    addTag(draft.value)
  } else if (e.key === 'Backspace' && !draft.value && props.modelValue.length) {
    removeAt(props.modelValue.length - 1)
  }
}
</script>

<template>
  <div class="y-tag-input" :class="{ 'is-disabled': disabled }">
    <div v-if="label || max > 0" class="y-tag-input__head">
      <span v-if="label" class="y-tag-input__label">{{ label }}</span>
      <span v-if="max > 0" class="y-tag-input__count">{{ modelValue.length }} / {{ max }}</span>
    </div>

    <div class="y-tag-input__box" @click="inputRef?.focus?.()">
      <span v-for="(tag, idx) in modelValue" :key="tag" class="y-tag-input__chip">
        <span>{{ tag }}</span>
        <button
          v-if="!disabled"
          type="button"
          class="y-tag-input__remove"
          :aria-label="`Remove ${tag}`"
          @click.stop="removeAt(idx)"
        >×</button>
      </span>

      <input
        ref="inputRef"
        v-model="draft"
        type="text"
        class="y-tag-input__field"
        :placeholder="modelValue.length ? '' : placeholder"
        :disabled="disabled || (max > 0 && modelValue.length >= max)"
        @keydown="onKeydown"
        @blur="addTag(draft)"
      />
    </div>
  </div>
</template>

<style scoped>
.y-tag-input {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.y-tag-input__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.y-tag-input__label {
  color: var(--text);
  font-size: 13px;
  font-weight: 600;
}

.y-tag-input__count {
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 11.5px;
}

.y-tag-input__box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  padding: 6px 10px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  cursor: text;
  transition: border-color 140ms var(--ease-out);
}

.y-tag-input__box:focus-within {
  border-color: var(--accent);
}

.y-tag-input.is-disabled .y-tag-input__box {
  opacity: 0.55;
  cursor: not-allowed;
}

.y-tag-input__chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  color: var(--accent-ink);
  background: var(--accent-soft);
  border-radius: 7px;
  font-size: 12.5px;
  font-weight: 600;
}

.y-tag-input__remove {
  padding: 0;
  color: inherit;
  background: transparent;
  border: 0;
  cursor: pointer;
  font-size: 13px;
  line-height: 1;
  opacity: 0.7;
}

.y-tag-input__remove:hover {
  opacity: 1;
}

.y-tag-input__field {
  flex: 1 1 80px;
  min-width: 80px;
  padding: 4px 2px;
  color: var(--text);
  background: transparent;
  border: 0;
  outline: none;
  font-family: var(--font-ui);
  font-size: 13.5px;
}

.y-tag-input__field::placeholder {
  color: var(--text-3);
}
</style>

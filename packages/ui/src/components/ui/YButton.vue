<script>
const VARIANT_MAP = {
  ink: 'ink',
  primary: 'ink',
  outline: 'outline',
  secondary: 'outline',
  paper: 'paper',
  tonal: 'paper',
  quiet: 'quiet',
  text: 'quiet',
  danger: 'danger',
}
</script>

<script setup>
import { computed } from 'vue'

defineOptions({ name: 'YButton' })

const props = defineProps({
  variant: {
    type: String,
    default: 'ink',
    validator: (value) => value in VARIANT_MAP,
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
  type: {
    type: String,
    default: 'button',
  },
  loading: Boolean,
  disabled: Boolean,
  block: Boolean,
})

const emit = defineEmits(['click'])

const resolvedVariant = computed(() => VARIANT_MAP[props.variant] || 'ink')
const isDisabled = computed(() => props.disabled || props.loading)

function onClick(event) {
  if (isDisabled.value) {
    event.preventDefault()
    event.stopPropagation()
    return
  }
  emit('click', event)
}
</script>

<template>
  <button
    :type="type"
    class="y-btn"
    :class="[`y-btn--${resolvedVariant}`, `y-btn--${size}`, { 'y-btn--block': block }]"
    :disabled="isDisabled"
    :aria-busy="loading ? 'true' : undefined"
    @click="onClick"
  >
    <span v-if="loading" class="y-btn__loader" aria-hidden="true"></span>
    <span class="y-btn__label"><slot /></span>
  </button>
</template>

<style scoped>
.y-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 40px;
  padding: 0 18px;
  color: var(--text);
  background: var(--surface-2);
  border: 0;
  border-radius: 10px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
  user-select: none;
}

.y-btn:focus-visible {
  outline-offset: 3px;
}

/* 主要按钮：蓝色微圆角 */
.y-btn--ink {
  color: var(--button-primary-text);
  background: var(--button-primary);
  box-shadow: var(--button-primary-shadow);
}

.y-btn--ink:hover:not(:disabled) {
  background: var(--button-primary-hover);
}

/* 次要按钮：浅灰微圆角 */
.y-btn--outline {
  color: var(--text);
  background: var(--surface-2);
}

.y-btn--outline:hover:not(:disabled) {
  background: var(--surface-3);
}

/* 浅蓝按钮：tonal 样式 */
.y-btn--paper {
  color: var(--accent-ink);
  background: var(--accent-soft);
}

.y-btn--paper:hover:not(:disabled) {
  background: var(--accent-soft-hover);
}

/* 文字按钮：蓝色文字 */
.y-btn--quiet {
  height: auto;
  min-height: 0;
  padding: 6px 9px;
  color: var(--accent);
  background: transparent;
  border-radius: 8px;
  font-weight: 650;
}

.y-btn--quiet:hover:not(:disabled) {
  color: var(--accent-hover);
  background: var(--accent-soft);
}

/* 危险操作：浅红微圆角 */
.y-btn--danger {
  color: var(--red);
  background: var(--red-soft);
}

.y-btn--danger:hover:not(:disabled) {
  box-shadow: 0 4px 10px var(--red-soft);
}

.y-btn--sm {
  height: 32px;
  padding: 0 12px;
  border-radius: 8px;
  font-size: 11.5px;
}

.y-btn--sm.y-btn--quiet {
  height: auto;
  padding: 4px 7px;
}

.y-btn--lg {
  height: 46px;
  padding: 0 23px;
  border-radius: 12px;
  font-size: 14px;
}

.y-btn--block {
  display: flex;
  width: 100%;
}

.y-btn:disabled {
  box-shadow: none;
  cursor: not-allowed;
  opacity: 0.42;
}

.y-btn__label {
  display: inline-block;
}

.y-btn__loader {
  flex: none;
  width: 12px;
  height: 12px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: y-spin 0.75s linear infinite;
}
</style>

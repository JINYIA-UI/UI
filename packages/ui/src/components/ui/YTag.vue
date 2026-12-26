<script setup>
defineOptions({ name: 'YTag' })

defineProps({
  tone: {
    type: String,
    default: 'info',
    validator: (value) => ['info', 'success', 'warning', 'danger', 'neutral'].includes(value),
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md'].includes(value),
  },
  closable: Boolean,
})

const emit = defineEmits(['close'])
</script>

<template>
  <span class="y-tag" :class="[`y-tag--${tone}`, `y-tag--${size}`]">
    <span class="y-tag__label"><slot /></span>
    <button
      v-if="closable"
      type="button"
      class="y-tag__close"
      aria-label="Remove tag"
      @click="emit('close')"
    >
      <span aria-hidden="true">×</span>
    </button>
  </span>
</template>

<style scoped>
.y-tag {
  --_fg: var(--accent-ink);
  --_bg: var(--accent-soft);

  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 10px;
  color: var(--_fg);
  background: var(--_bg);
  border-radius: var(--radius-xs);
  font-family: var(--font-ui);
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
}

.y-tag--sm {
  height: 22px;
  padding: 0 8px;
  font-size: 11px;
}

.y-tag--info {
  --_fg: var(--accent-ink);
  --_bg: var(--accent-soft);
}

.y-tag--success {
  --_fg: var(--green);
  --_bg: var(--green-soft);
}

.y-tag--warning {
  --_fg: var(--amber);
  --_bg: var(--amber-soft);
}

.y-tag--danger {
  --_fg: var(--red);
  --_bg: var(--red-soft);
}

.y-tag--neutral {
  --_fg: var(--text-2);
  --_bg: var(--surface-2);
}

.y-tag__close {
  display: inline-grid;
  place-items: center;
  width: 16px;
  height: 16px;
  margin-right: -4px;
  padding: 0;
  color: currentColor;
  background: transparent;
  border: 0;
  border-radius: 5px;
  cursor: pointer;
  opacity: 0.65;
  transition: opacity 140ms var(--ease-out), background-color 140ms var(--ease-out);
}

.y-tag__close span {
  font-size: 14px;
  line-height: 1;
  transform: translateY(-0.5px);
}

.y-tag__close:hover {
  background: var(--hairline);
  opacity: 1;
}
</style>

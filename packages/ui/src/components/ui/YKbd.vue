<script setup>
defineOptions({ name: 'YKbd' })

defineProps({
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md'].includes(value),
  },
})
</script>

<template>
  <kbd class="y-kbd" :class="`y-kbd--${size}`">
    <slot />
  </kbd>
</template>

<style scoped>
.y-kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 24px;
  padding: 0 7px;
  color: var(--text-2);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-bottom-width: 2px;
  border-radius: 7px;
  box-shadow: 0 1px 1px rgba(15, 23, 42, 0.04);
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 650;
  line-height: 1;
  white-space: nowrap;
  user-select: none;
  transition:
    transform 100ms var(--ease-out),
    border-bottom-width 100ms var(--ease-out),
    background-color 140ms var(--ease-out),
    border-color 140ms var(--ease-out);
}

.y-kbd:hover {
  color: var(--text);
  background: var(--surface-2);
  border-color: var(--accent);
}

.y-kbd:active {
  border-bottom-width: 1px;
  transform: translateY(1px);
}

.y-kbd--sm {
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 6px;
  font-size: 10.5px;
}
</style>

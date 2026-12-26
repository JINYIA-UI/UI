<script setup>
import { computed } from 'vue'

defineOptions({ name: 'YResult' })

const props = defineProps({
  tone: {
    type: String,
    default: 'info',
    validator: (v) => ['success', 'info', 'warning', 'danger'].includes(v),
  },
  title: { type: String, default: '' },
  description: { type: String, default: '' },
})

const symbol = computed(() => ({
  success: '✓',
  info: 'i',
  warning: '!',
  danger: '×',
})[props.tone])
</script>

<template>
  <div class="y-result" :class="`y-result--${tone}`">
    <div class="y-result__icon" aria-hidden="true">{{ symbol }}</div>
    <h3 v-if="title" class="y-result__title">{{ title }}</h3>
    <p v-if="description" class="y-result__desc">{{ description }}</p>
    <div v-if="$slots.action" class="y-result__actions">
      <slot name="action" />
    </div>
  </div>
</template>

<style scoped>
.y-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 36px 24px;
  text-align: center;
}

.y-result__icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 999px;
  font-size: 24px;
  font-weight: 800;
  line-height: 1;
}

.y-result--info .y-result__icon {
  color: var(--accent);
  background: var(--accent-soft);
}

.y-result--success .y-result__icon {
  color: var(--green);
  background: var(--green-soft);
}

.y-result--warning .y-result__icon {
  color: var(--amber);
  background: var(--amber-soft);
}

.y-result--danger .y-result__icon {
  color: var(--red);
  background: var(--red-soft);
}

.y-result__title {
  margin: 4px 0 0;
  color: var(--text);
  font-size: 19px;
  font-weight: 760;
}

.y-result__desc {
  margin: 0;
  max-width: 46ch;
  color: var(--text-2);
  font-size: 13.5px;
  line-height: 1.6;
}

.y-result__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-top: 8px;
}
</style>

<script setup>
defineOptions({ name: 'YEmpty' })

defineProps({
  title: { type: String, default: '暂无内容' },
  description: { type: String, default: '' },
  compact: Boolean,
})
</script>

<template>
  <div class="y-empty" :class="{ 'is-compact': compact }">
    <span class="y-empty__mark" aria-hidden="true">○</span>
    <h3 class="y-empty__title">{{ title }}</h3>
    <p v-if="description" class="y-empty__desc">{{ description }}</p>
    <div v-if="$slots.action" class="y-empty__action">
      <slot name="action" />
    </div>
  </div>
</template>

<style scoped>
.y-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 220px;
  padding: 32px 20px 36px;
  text-align: center;
  border-top: 1px solid var(--border);
}

.y-empty.is-compact {
  min-height: 140px;
  padding: 20px 16px;
  background: var(--surface-2);
  border-top: 0;
  border-radius: var(--radius-md);
}

.y-empty__mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  margin-bottom: 10px;
  color: var(--accent);
  background: var(--accent-soft);
  border-radius: 50%;
  font-size: 16px;
  line-height: 1;
}

.y-empty__title {
  color: var(--text);
  font-family: var(--font-ui);
  font-size: 16px;
  font-weight: 750;
  line-height: 1.4;
}

.y-empty.is-compact .y-empty__title {
  font-size: 14px;
}

.y-empty__desc {
  max-width: 38ch;
  margin-top: 5px;
  color: var(--text-3);
  font-size: 12.5px;
  line-height: 1.7;
}

.y-empty__action {
  margin-top: 14px;
}
</style>

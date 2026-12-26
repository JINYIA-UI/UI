<script setup>
import { computed } from 'vue'

defineOptions({ name: 'YDescriptions' })

const props = defineProps({
  title: { type: String, default: '' },
  items: { type: Array, default: () => [] },
  columns: { type: Number, default: 2 },
  bordered: Boolean,
})

const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${Math.max(1, Math.min(4, Math.floor(props.columns)))}, minmax(0, 1fr))`,
}))

function itemStyle(item) {
  if (!item.span || item.span <= 1) return undefined
  const span = Math.min(Math.max(1, Math.floor(item.span)), Math.max(1, props.columns))
  return { gridColumn: `span ${span} / span ${span}` }
}
</script>

<template>
  <section class="y-desc" :class="{ 'is-bordered': bordered }">
    <h3 v-if="title" class="y-desc__title">{{ title }}</h3>

    <dl class="y-desc__grid" :style="gridStyle">
      <div
        v-for="(item, idx) in items"
        :key="item.key ?? item.label ?? idx"
        class="y-desc__item"
        :style="itemStyle(item)"
      >
        <dt class="y-desc__label">{{ item.label }}</dt>
        <dd class="y-desc__value">
          <slot
            v-if="item.key"
            :name="`value-${item.key}`"
            :item="item"
            :value="item.value"
          >
            {{ item.value }}
          </slot>
          <template v-else>{{ item.value }}</template>
        </dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
.y-desc {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  min-width: 0;
}

.y-desc__title {
  color: var(--text);
  font-size: 14.5px;
  font-weight: 730;
  line-height: 1.35;
}

.y-desc__grid {
  display: grid;
  gap: 14px 20px;
  margin: 0;
}

.y-desc__item {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.y-desc__label {
  color: var(--text-3);
  font-size: 12px;
  font-weight: 600;
  line-height: 1.4;
}

.y-desc__value {
  margin: 0;
  color: var(--text);
  font-size: 13.5px;
  font-weight: 550;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.y-desc.is-bordered .y-desc__grid {
  gap: 0;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}

.y-desc.is-bordered .y-desc__item {
  padding: 12px 16px;
  border-right: 1px solid var(--hairline);
  border-bottom: 1px solid var(--hairline);
}

@media (max-width: 600px) {
  .y-desc__grid {
    grid-template-columns: minmax(0, 1fr) !important;
  }

  .y-desc__item {
    grid-column: span 1 / span 1 !important;
  }

  .y-desc.is-bordered .y-desc__item {
    border-right: 0;
  }
}
</style>

<script setup>
defineOptions({ name: 'YStat' })

defineProps({
  label: { type: String, default: '' },
  value: { type: [String, Number], default: '' },
  delta: { type: String, default: '' },
  deltaTone: {
    type: String,
    default: 'neutral',
    validator: (value) => ['up', 'down', 'neutral'].includes(value),
  },
  note: { type: String, default: '' },
  tone: {
    type: String,
    default: 'accent',
    validator: (value) => ['accent', 'success', 'warning', 'danger', 'none'].includes(value),
  },
})
</script>

<template>
  <article class="y-stat" :class="`y-stat--${tone}`">
    <div class="y-stat__head">
      <p v-if="label" class="y-stat__label">{{ label }}</p>
      <slot name="extra" />
    </div>

    <div class="y-stat__value-row">
      <strong class="y-stat__value">
        <slot>{{ value }}</slot>
      </strong>
      <span v-if="delta" class="y-stat__delta" :class="`is-${deltaTone}`">
        {{ delta }}
      </span>
    </div>

    <p v-if="note" class="y-stat__note">{{ note }}</p>
  </article>
</template>

<style scoped>
.y-stat {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  padding: 18px 20px;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.y-stat::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 3px;
  background: transparent;
}

.y-stat--accent::before {
  background: var(--accent);
}

.y-stat--success::before {
  background: var(--green);
}

.y-stat--warning::before {
  background: var(--amber);
}

.y-stat--danger::before {
  background: var(--red);
}

.y-stat__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.y-stat__label {
  color: var(--text-2);
  font-size: 12.5px;
  font-weight: 650;
  line-height: 1.4;
}

.y-stat__value-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px 10px;
}

.y-stat__value {
  color: var(--text);
  font-family: var(--font-display);
  font-size: clamp(1.35rem, 1.9vw, 1.65rem);
  font-weight: 780;
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
  letter-spacing: -0.03em;
}

.y-stat__delta {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: var(--radius-xs);
  font-size: 11.5px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1.4;
  white-space: nowrap;
}

.y-stat__delta.is-up {
  color: var(--green);
  background: var(--green-soft);
}

.y-stat__delta.is-down {
  color: var(--red);
  background: var(--red-soft);
}

.y-stat__delta.is-neutral {
  color: var(--text-2);
  background: var(--surface-2);
}

.y-stat__note {
  color: var(--text-3);
  font-size: 12px;
  line-height: 1.5;
}
</style>

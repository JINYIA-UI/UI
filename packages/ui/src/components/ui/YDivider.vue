<script setup>
import { computed, useSlots } from 'vue'

defineOptions({ name: 'YDivider' })

const props = defineProps({
  direction: {
    type: String,
    default: 'horizontal',
    validator: (value) => ['horizontal', 'vertical'].includes(value),
  },
  label: { type: String, default: '' },
  align: {
    type: String,
    default: 'center',
    validator: (value) => ['left', 'center', 'right'].includes(value),
  },
  dashed: Boolean,
})

const slots = useSlots()

const hasLabel = computed(
  () => props.direction === 'horizontal' && (Boolean(props.label) || Boolean(slots.default)),
)
</script>

<template>
  <div
    class="y-divider"
    :class="[
      `y-divider--${direction}`,
      hasLabel ? `has-label is-align-${align}` : '',
      { 'is-dashed': dashed },
    ]"
    role="separator"
    :aria-orientation="direction"
  >
    <span v-if="hasLabel" class="y-divider__label">
      <slot>{{ label }}</slot>
    </span>
  </div>
</template>

<style scoped>
.y-divider--horizontal {
  display: flex;
  align-items: center;
  width: 100%;
  min-width: 0;
  margin: 16px 0;
}

.y-divider--horizontal::before,
.y-divider--horizontal::after {
  content: '';
  flex: 1 1 auto;
  height: 0;
  border-top: 1px solid var(--border);
}

.y-divider--horizontal.is-dashed::before,
.y-divider--horizontal.is-dashed::after {
  border-top-style: dashed;
}

.y-divider--horizontal:not(.has-label)::after {
  display: none;
}

.y-divider--horizontal.is-align-left::before {
  flex: 0 0 24px;
}

.y-divider--horizontal.is-align-right::after {
  flex: 0 0 24px;
}

.y-divider__label {
  flex: none;
  padding: 0 12px;
  color: var(--text-3);
  font-size: 12px;
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
}

.y-divider--vertical {
  display: inline-block;
  width: 0;
  height: 1.1em;
  margin: 0 10px;
  vertical-align: middle;
  border-left: 1px solid var(--border);
}

.y-divider--vertical.is-dashed {
  border-left-style: dashed;
}
</style>

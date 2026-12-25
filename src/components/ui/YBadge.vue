<script>
const TONE_MAP = {
  ink: 'ink',
  neutral: 'ink',
  cinnabar: 'cinnabar',
  danger: 'cinnabar',
  moss: 'moss',
  success: 'moss',
  ochre: 'ochre',
  warning: 'ochre',
  indigo: 'indigo',
  info: 'indigo',
}
</script>

<script setup>
import { computed } from 'vue'

defineOptions({ name: 'YBadge' })

const props = defineProps({
  tone: {
    type: String,
    default: 'ink',
    validator: (value) => value in TONE_MAP,
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md'].includes(value),
  },
})

const resolvedTone = computed(() => TONE_MAP[props.tone] || 'ink')
</script>

<template>
  <span class="y-badge" :class="[`y-badge--${resolvedTone}`, `y-badge--${size}`]">
    <slot />
  </span>
</template>

<style scoped>
.y-badge {
  --_fg: var(--text-3);
  --_bg: var(--surface-2);

  display: inline-flex;
  align-items: center;
  flex: none;
  padding: 5px 9px;
  color: var(--_fg);
  background: var(--_bg);
  border-radius: var(--radius-xs);
  font-family: var(--font-ui);
  font-size: 10.5px;
  font-weight: 700;
  line-height: 1.35;
  white-space: nowrap;
}

.y-badge--sm {
  padding: 3px 7px;
  font-size: 10px;
}

.y-badge--ink {
  --_fg: var(--text-3);
  --_bg: var(--surface-2);
}

.y-badge--cinnabar {
  --_fg: var(--red);
  --_bg: var(--red-soft);
}

.y-badge--moss {
  --_fg: var(--green);
  --_bg: var(--green-soft);
}

.y-badge--ochre {
  --_fg: var(--amber);
  --_bg: var(--amber-soft);
}

.y-badge--indigo {
  --_fg: var(--accent-ink);
  --_bg: var(--accent-soft);
}
</style>

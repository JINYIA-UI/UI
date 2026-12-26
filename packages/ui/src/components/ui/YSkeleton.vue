<script setup>
import { computed } from 'vue'

defineOptions({ name: 'YSkeleton' })

const props = defineProps({
  variant: {
    type: String,
    default: 'text',
    validator: (value) => ['text', 'rect', 'circle'].includes(value),
  },
  lines: { type: Number, default: 1 },
  width: { type: String, default: '' },
  height: { type: String, default: '' },
  radius: { type: String, default: '' },
  animated: { type: Boolean, default: true },
})

const lineCount = computed(() => Math.max(1, Math.min(12, Math.floor(props.lines))))

const blockStyle = computed(() => {
  const style = {}
  if (props.width) style.width = props.width
  if (props.height) style.height = props.height
  if (props.radius) style.borderRadius = props.radius
  return style
})

function lineStyle(index) {
  const style = {}
  if (props.height) style.height = props.height
  if (props.radius) style.borderRadius = props.radius
  if (props.width) {
    style.width = props.width
  } else if (lineCount.value > 1 && index === lineCount.value) {
    style.width = '68%'
  }
  return style
}
</script>

<template>
  <div v-if="variant === 'text' && lineCount > 1" class="y-skeleton-group" aria-hidden="true">
    <span
      v-for="idx in lineCount"
      :key="idx"
      class="y-skeleton y-skeleton--text"
      :class="{ 'is-animated': animated }"
      :style="lineStyle(idx)"
    ></span>
  </div>
  <span
    v-else
    class="y-skeleton"
    :class="[`y-skeleton--${variant}`, { 'is-animated': animated }]"
    :style="blockStyle"
    aria-hidden="true"
  ></span>
</template>

<style scoped>
.y-skeleton-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
}

.y-skeleton {
  display: block;
  background: var(--surface-3);
  border-radius: var(--radius-xs);
}

.y-skeleton.is-animated {
  background: linear-gradient(90deg, var(--surface-2) 25%, var(--surface-3) 50%, var(--surface-2) 75%);
  background-size: 200% 100%;
  animation: y-shimmer 1.6s ease-in-out infinite;
}

.y-skeleton--text {
  width: 100%;
  height: 14px;
  border-radius: 6px;
}

.y-skeleton--rect {
  width: 100%;
  height: 96px;
  border-radius: var(--radius-md);
}

.y-skeleton--circle {
  flex: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
}
</style>

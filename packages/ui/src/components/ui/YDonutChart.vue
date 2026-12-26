<script setup>
import { computed, ref } from 'vue'

defineOptions({ name: 'YDonutChart' })

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
  size: { type: Number, default: 156 },
  thickness: { type: Number, default: 22 },
  centerLabel: { type: String, default: '' },
  centerValue: { type: [String, Number], default: '' },
  showLegend: { type: Boolean, default: true },
  unit: { type: String, default: '' },
})

const FALLBACK_COLORS = [
  '#0052d9',
  '#2ba471',
  '#e37318',
  '#6366f1',
  '#0284c7',
  '#d54941',
]

const hoveredIdx = ref(-1)

const total = computed(() =>
  props.items.reduce((acc, item) => acc + Math.max(0, Number(item.value) || 0), 0),
)

const slices = computed(() => {
  const sum = total.value || 1
  let cursor = 0
  return props.items.map((item, idx) => {
    const val = Math.max(0, Number(item.value) || 0)
    const pct = (val / sum) * 100
    const start = cursor
    cursor += pct
    return {
      key: item.label || `d-${idx}`,
      label: item.label || `Item ${idx + 1}`,
      value: val,
      pct: Math.round(pct),
      start,
      end: cursor,
      color: item.color || FALLBACK_COLORS[idx % FALLBACK_COLORS.length],
    }
  })
})

const ringBackground = computed(() => {
  if (!slices.value.length || total.value <= 0) return 'var(--surface-2)'
  const stops = slices.value.map((s, idx) => {
    const dim = hoveredIdx.value >= 0 && hoveredIdx.value !== idx
    const color = dim ? 'var(--surface-3)' : s.color
    return `${color} ${s.start.toFixed(2)}% ${s.end.toFixed(2)}%`
  })
  return `conic-gradient(${stops.join(', ')})`
})

const displayValue = computed(() => {
  if (hoveredIdx.value >= 0 && slices.value[hoveredIdx.value]) {
    const s = slices.value[hoveredIdx.value]
    return `${s.value}${props.unit}`
  }
  if (props.centerValue !== '') return String(props.centerValue)
  return `${total.value}${props.unit}`
})

const displayLabel = computed(() => {
  if (hoveredIdx.value >= 0 && slices.value[hoveredIdx.value]) {
    const s = slices.value[hoveredIdx.value]
    return `${s.label} · ${s.pct}%`
  }
  return props.centerLabel
})

const holeInset = computed(() => Math.min(Math.floor(props.size / 2) - 10, Math.max(8, props.thickness)))
</script>

<template>
  <div class="y-donut">
    <div
      class="y-donut__ring"
      :style="{
        width: `${size}px`,
        height: `${size}px`,
        background: ringBackground,
      }"
      role="img"
      :aria-label="centerLabel || 'Donut chart'"
    >
      <div class="y-donut__hole" :style="{ inset: `${holeInset}px` }">
        <strong class="y-donut__val">{{ displayValue }}</strong>
        <span v-if="displayLabel" class="y-donut__label">{{ displayLabel }}</span>
      </div>
    </div>

    <div v-if="showLegend && slices.length" class="y-donut__legend">
      <button
        v-for="(item, idx) in slices"
        :key="item.key"
        type="button"
        class="y-donut__item"
        :class="{ 'is-dim': hoveredIdx >= 0 && hoveredIdx !== idx }"
        @pointerenter="hoveredIdx = idx"
        @pointerleave="hoveredIdx = -1"
        @focus="hoveredIdx = idx"
        @blur="hoveredIdx = -1"
      >
        <span class="y-donut__dot" :style="{ background: item.color }"></span>
        <span class="y-donut__name">{{ item.label }}</span>
        <span class="y-donut__pct">{{ item.pct }}%</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.y-donut {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  width: 100%;
  min-width: 0;
}

.y-donut__ring {
  position: relative;
  flex: none;
  border-radius: 50%;
  transition: background 180ms var(--ease-out);
}

.y-donut__hole {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  padding: 6px;
  text-align: center;
  background: var(--surface);
  border-radius: 50%;
}

.y-donut__val {
  color: var(--text);
  font-family: var(--font-ui);
  font-size: 20px;
  font-weight: 760;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}

.y-donut__label {
  max-width: 96%;
  overflow: hidden;
  color: var(--text-3);
  font-size: 11px;
  line-height: 1.2;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.y-donut__legend {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.y-donut__item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 3px 6px;
  color: var(--text-2);
  background: transparent;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 12.5px;
  transition: opacity 140ms var(--ease-out), background-color 140ms var(--ease-out);
}

.y-donut__item:hover {
  background: var(--surface-2);
}

.y-donut__item.is-dim {
  opacity: 0.45;
}

.y-donut__dot {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 999px;
}

.y-donut__name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.y-donut__pct {
  margin-left: auto;
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}
</style>

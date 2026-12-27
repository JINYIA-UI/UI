<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

defineOptions({ name: 'YRadarChart' })

const props = defineProps({
  indicators: {
    type: Array,
    default: () => [],
  },
  series: {
    type: Array,
    default: () => [],
  },
  size: { type: Number, default: 250 },
  levels: { type: Number, default: 4 },
  showLegend: { type: Boolean, default: true },
})

const canvasRef = ref(null)
const hiddenKeys = ref(new Set())

const FALLBACK_COLORS = ['#0052d9', '#2ba471', '#e37318', '#6366f1']

const normalizedSeries = computed(() =>
  props.series.map((s, idx) => {
    const key = s.name || `r-${idx}`
    return {
      key,
      name: s.name || `Series ${idx + 1}`,
      values: Array.isArray(s.values) ? s.values : [],
      color: s.color || FALLBACK_COLORS[idx % FALLBACK_COLORS.length],
      hidden: hiddenKeys.value.has(key),
    }
  }),
)

let themeObserver = null

function getCssVar(name, fallback) {
  if (typeof window === 'undefined') return fallback
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback
}

function hexToRgba(hex, alpha) {
  const clean = (hex || '#0052d9').replace('#', '')
  if (clean.length === 6) {
    return `rgba(${parseInt(clean.slice(0, 2), 16)}, ${parseInt(clean.slice(2, 4), 16)}, ${parseInt(clean.slice(4, 6), 16)}, ${alpha})`
  }
  return `rgba(0, 82, 217, ${alpha})`
}

function toggleSeries(key) {
  const next = new Set(hiddenKeys.value)
  if (next.has(key)) next.delete(key)
  else if (next.size < normalizedSeries.value.length - 1) next.add(key)
  hiddenKeys.value = next
}

function draw() {
  const canvas = canvasRef.value
  const n = props.indicators.length
  if (!canvas || n < 3) return
  const s = props.size
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(s * dpr)
  canvas.height = Math.round(s * dpr)
  canvas.style.width = `${s}px`
  canvas.style.height = `${s}px`

  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, s, s)

  const cx = s / 2
  const cy = s / 2
  const radius = Math.max(30, s / 2 - 52)
  const borderCol = getCssVar('--border-strong', '#cbd5e1')
  const gridCol = getCssVar('--border', '#e6ecf5')
  const textCol = getCssVar('--text-2', '#475569')
  const font = getCssVar('--font-ui', 'sans-serif')

  const angleAt = (i) => -Math.PI / 2 + (Math.PI * 2 * i) / n

  // Concentric polygon grid
  for (let lvl = 1; lvl <= props.levels; lvl++) {
    const r = (radius * lvl) / props.levels
    ctx.beginPath()
    for (let i = 0; i < n; i++) {
      const a = angleAt(i)
      const x = cx + Math.cos(a) * r
      const y = cy + Math.sin(a) * r
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.closePath()
    ctx.strokeStyle = lvl === props.levels ? borderCol : gridCol
    ctx.lineWidth = 1
    ctx.stroke()
  }

  // Axis lines & labels
  ctx.font = `600 11.5px ${font}`
  for (let i = 0; i < n; i++) {
    const a = angleAt(i)
    const x = cx + Math.cos(a) * radius
    const y = cy + Math.sin(a) * radius
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.lineTo(x, y)
    ctx.strokeStyle = gridCol
    ctx.stroke()

    const lx = cx + Math.cos(a) * (radius + 14)
    const ly = cy + Math.sin(a) * (radius + 14)
    ctx.fillStyle = textCol
    const cos = Math.cos(a)
    ctx.textAlign = Math.abs(cos) < 0.2 ? 'center' : cos > 0 ? 'left' : 'right'
    ctx.textBaseline = 'middle'
    ctx.fillText(String(props.indicators[i].name || ''), lx, ly)
  }

  // Series polygons
  for (const ser of normalizedSeries.value) {
    if (ser.hidden) continue
    ctx.beginPath()
    const pts = []
    for (let i = 0; i < n; i++) {
      const maxVal = Math.max(1e-6, Number(props.indicators[i].max) || 100)
      const ratio = Math.max(0, Math.min(1, (Number(ser.values[i]) || 0) / maxVal))
      const a = angleAt(i)
      const x = cx + Math.cos(a) * radius * ratio
      const y = cy + Math.sin(a) * radius * ratio
      pts.push({ x, y })
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.closePath()
    ctx.fillStyle = hexToRgba(ser.color, 0.2)
    ctx.fill()
    ctx.strokeStyle = ser.color
    ctx.lineWidth = 2
    ctx.stroke()

    for (const p of pts) {
      ctx.beginPath()
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2)
      ctx.fillStyle = ser.color
      ctx.fill()
    }
  }
}

watch(
  () => [props.indicators, props.series, props.size, props.levels, hiddenKeys.value],
  draw,
  { deep: true },
)

onMounted(() => {
  draw()
  if (typeof MutationObserver !== 'undefined') {
    themeObserver = new MutationObserver(draw)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  }
})

onBeforeUnmount(() => {
  if (themeObserver) themeObserver.disconnect()
})
</script>

<template>
  <div class="y-radar">
    <canvas ref="canvasRef" class="y-radar__canvas"></canvas>
    <div v-if="showLegend && normalizedSeries.length" class="y-radar__legend">
      <button
        v-for="item in normalizedSeries"
        :key="item.key"
        type="button"
        class="y-radar__btn"
        :class="{ 'is-hidden': item.hidden }"
        @click="toggleSeries(item.key)"
      >
        <span class="y-radar__dot" :style="{ background: item.color }"></span>
        <span>{{ item.name }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.y-radar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  width: 100%;
}

.y-radar__canvas {
  display: block;
  max-width: 100%;
}

.y-radar__legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.y-radar__btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  color: var(--text-2);
  background: var(--surface-2);
  border: 1px solid transparent;
  border-radius: 999px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 12px;
  font-weight: 560;
}

.y-radar__btn:hover {
  border-color: var(--border-strong);
}

.y-radar__btn.is-hidden {
  opacity: 0.42;
  text-decoration: line-through;
}

.y-radar__dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
}
</style>

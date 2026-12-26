<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

defineOptions({ name: 'YLineChart' })

const props = defineProps({
  series: {
    type: Array,
    default: () => [],
  },
  labels: {
    type: Array,
    default: () => [],
  },
  height: { type: Number, default: 220 },
  smooth: { type: Boolean, default: true },
  area: { type: Boolean, default: true },
  showGrid: { type: Boolean, default: true },
  showDots: { type: Boolean, default: true },
  showLegend: { type: Boolean, default: true },
  unit: { type: String, default: '' },
})

const containerRef = ref(null)
const canvasRef = ref(null)
const hiddenSeries = ref(new Set())
const hoverIndex = ref(-1)
const tooltipPos = ref({ x: 0, y: 0, alignRight: false })
const widthPx = ref(0)

const FALLBACK_COLORS = [
  '#0052d9',
  '#2ba471',
  '#e37318',
  '#6366f1',
  '#d54941',
  '#0284c7',
]

const normalizedSeries = computed(() =>
  props.series.map((s, idx) => ({
    key: s.name || `s-${idx}`,
    name: s.name || `Series ${idx + 1}`,
    data: Array.isArray(s.data) ? s.data.map((n) => (Number.isFinite(Number(n)) ? Number(n) : 0)) : [],
    color: s.color || FALLBACK_COLORS[idx % FALLBACK_COLORS.length],
    hidden: hiddenSeries.value.has(s.name || `s-${idx}`),
  })),
)

const visibleSeries = computed(() => normalizedSeries.value.filter((s) => !s.hidden))

const pointCount = computed(() => {
  const fromLabels = props.labels.length
  const fromData = normalizedSeries.value.reduce((m, s) => Math.max(m, s.data.length), 0)
  return Math.max(fromLabels, fromData)
})

const hoverValues = computed(() => {
  if (hoverIndex.value < 0) return []
  return visibleSeries.value.map((s) => ({
    key: s.key,
    name: s.name,
    color: s.color,
    value: s.data[hoverIndex.value] ?? 0,
  }))
})

const hoverLabel = computed(() => {
  if (hoverIndex.value < 0) return ''
  return props.labels[hoverIndex.value] ?? String(hoverIndex.value + 1)
})

const PAD = { top: 18, right: 16, bottom: 28, left: 46 }

let resizeObserver = null
let themeObserver = null

function toggleSeries(key) {
  const next = new Set(hiddenSeries.value)
  if (next.has(key)) next.delete(key)
  else if (next.size < normalizedSeries.value.length - 1) next.add(key)
  hiddenSeries.value = next
}

function getCssVar(name, fallback) {
  if (typeof window === 'undefined') return fallback
  const val = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return val || fallback
}

function computeBounds(list) {
  let min = Infinity
  let max = -Infinity
  for (const s of list) {
    for (const v of s.data) {
      if (v < min) min = v
      if (v > max) max = v
    }
  }
  if (!Number.isFinite(min) || !Number.isFinite(max)) return { min: 0, max: 100 }
  if (min > 0) min = 0
  if (min === max) max = min + 10
  const span = max - min
  const paddedMax = max + span * 0.12
  const rawStep = paddedMax / 4
  const mag = Math.pow(10, Math.floor(Math.log10(Math.max(rawStep, 1e-6))))
  const step = Math.ceil(rawStep / mag) * mag
  return { min: Math.min(0, Math.floor(min / step) * step), max: Math.ceil(paddedMax / step) * step, step }
}

function hexToRgba(hex, alpha) {
  const clean = (hex || '#0052d9').replace('#', '')
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16)
    const g = parseInt(clean[1] + clean[1], 16)
    const b = parseInt(clean[2] + clean[2], 16)
    return `rgba(${r}, ${g}, ${b}, ${alpha})`
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16)
    const g = parseInt(clean.slice(2, 4), 16)
    const b = parseInt(clean.slice(4, 6), 16)
    return `rgba(${r}, ${g}, ${b}, ${alpha})`
  }
  return `rgba(0, 82, 217, ${alpha})`
}

function drawSmoothPath(ctx, pts) {
  if (!pts.length) return
  ctx.moveTo(pts[0].x, pts[0].y)
  if (pts.length === 1) return
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] || p2
    const cp1x = p1.x + (p2.x - p0.x) / 6
    const cp1y = p1.y + (p2.y - p0.y) / 6
    const cp2x = p2.x - (p3.x - p1.x) / 6
    const cp2y = p2.y - (p3.y - p1.y) / 6
    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, p2.x, p2.y)
  }
}

function draw() {
  const canvas = canvasRef.value
  const wrap = containerRef.value
  if (!canvas || !wrap) return
  const w = Math.floor(wrap.clientWidth)
  if (w <= 0) return
  widthPx.value = w
  const h = props.height
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(w * dpr)
  canvas.height = Math.round(h * dpr)
  canvas.style.width = `${w}px`
  canvas.style.height = `${h}px`

  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, w, h)

  const plotW = Math.max(10, w - PAD.left - PAD.right)
  const plotH = Math.max(10, h - PAD.top - PAD.bottom)
  const borderCol = getCssVar('--border', '#e6ecf5')
  const textCol = getCssVar('--text-3', '#64748b')
  const surfaceCol = getCssVar('--surface', '#ffffff')
  const fontFamily = getCssVar('--font-mono', 'monospace')

  const count = Math.max(1, pointCount.value)
  const bounds = computeBounds(visibleSeries.value)
  const ySpan = Math.max(1e-6, bounds.max - bounds.min)
  const xAt = (i) => (count === 1 ? PAD.left + plotW / 2 : PAD.left + (i / (count - 1)) * plotW)
  const yAt = (v) => PAD.top + plotH - ((v - bounds.min) / ySpan) * plotH

  // Grid & Y ticks
  ctx.font = `500 11px ${fontFamily}`
  ctx.textBaseline = 'middle'
  const ticks = 4
  for (let i = 0; i <= ticks; i++) {
    const val = bounds.min + (ySpan * i) / ticks
    const y = Math.round(yAt(val)) + 0.5
    if (props.showGrid) {
      ctx.beginPath()
      ctx.strokeStyle = borderCol
      ctx.lineWidth = 1
      ctx.setLineDash(i === 0 ? [] : [3, 4])
      ctx.moveTo(PAD.left, y)
      ctx.lineTo(w - PAD.right, y)
      ctx.stroke()
      ctx.setLineDash([])
    }
    ctx.fillStyle = textCol
    ctx.textAlign = 'right'
    const labelStr = Math.abs(val) >= 1000 ? `${(val / 1000).toFixed(val % 1000 === 0 ? 0 : 1)}k` : String(Math.round(val * 10) / 10)
    ctx.fillText(labelStr, PAD.left - 8, y)
  }

  // X labels
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  const maxXLabels = Math.max(2, Math.floor(plotW / 58))
  const stride = Math.max(1, Math.ceil(count / maxXLabels))
  for (let i = 0; i < count; i++) {
    if (i % stride !== 0 && i !== count - 1) continue
    const lbl = props.labels[i] ?? String(i + 1)
    ctx.fillStyle = textCol
    ctx.fillText(String(lbl), xAt(i), PAD.top + plotH + 8)
  }

  // Hover vertical guide line
  if (hoverIndex.value >= 0 && hoverIndex.value < count) {
    const hx = Math.round(xAt(hoverIndex.value)) + 0.5
    ctx.beginPath()
    ctx.strokeStyle = getCssVar('--border-strong', '#cbd5e1')
    ctx.lineWidth = 1
    ctx.setLineDash([3, 3])
    ctx.moveTo(hx, PAD.top)
    ctx.lineTo(hx, PAD.top + plotH)
    ctx.stroke()
    ctx.setLineDash([])
  }

  // Series curves
  for (const s of visibleSeries.value) {
    const pts = s.data.map((v, i) => ({ x: xAt(i), y: yAt(v) }))
    if (!pts.length) continue

    if (props.area && pts.length > 1) {
      ctx.beginPath()
      if (props.smooth) drawSmoothPath(ctx, pts)
      else {
        ctx.moveTo(pts[0].x, pts[0].y)
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y)
      }
      ctx.lineTo(pts[pts.length - 1].x, PAD.top + plotH)
      ctx.lineTo(pts[0].x, PAD.top + plotH)
      ctx.closePath()
      const grad = ctx.createLinearGradient(0, PAD.top, 0, PAD.top + plotH)
      grad.addColorStop(0, hexToRgba(s.color, 0.2))
      grad.addColorStop(1, hexToRgba(s.color, 0.01))
      ctx.fillStyle = grad
      ctx.fill()
    }

    ctx.beginPath()
    if (props.smooth) drawSmoothPath(ctx, pts)
    else {
      ctx.moveTo(pts[0].x, pts[0].y)
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y)
    }
    ctx.strokeStyle = s.color
    ctx.lineWidth = 2
    ctx.lineJoin = 'round'
    ctx.lineCap = 'round'
    ctx.stroke()

    if (props.showDots || hoverIndex.value >= 0) {
      for (let i = 0; i < pts.length; i++) {
        const active = i === hoverIndex.value
        if (!props.showDots && !active) continue
        ctx.beginPath()
        ctx.arc(pts[i].x, pts[i].y, active ? 5 : 3, 0, Math.PI * 2)
        ctx.fillStyle = active ? s.color : surfaceCol
        ctx.fill()
        ctx.lineWidth = 2
        ctx.strokeStyle = active ? surfaceCol : s.color
        ctx.stroke()
      }
    }
  }
}

function onPointerMove(e) {
  const wrap = containerRef.value
  if (!wrap || pointCount.value <= 0) return
  const rect = wrap.getBoundingClientRect()
  const mx = e.clientX - rect.left
  const plotW = Math.max(10, rect.width - PAD.left - PAD.right)
  const count = pointCount.value
  let idx = 0
  if (count > 1) {
    const ratio = (mx - PAD.left) / plotW
    idx = Math.round(Math.max(0, Math.min(1, ratio)) * (count - 1))
  }
  hoverIndex.value = idx
  const x = count === 1 ? PAD.left + plotW / 2 : PAD.left + (idx / (count - 1)) * plotW
  tooltipPos.value = {
    x,
    y: PAD.top + 8,
    alignRight: x > rect.width * 0.62,
  }
  draw()
}

function onPointerLeave() {
  hoverIndex.value = -1
  draw()
}

watch(
  () => [props.series, props.labels, props.height, props.smooth, props.area, props.showGrid, props.showDots, hiddenSeries.value],
  () => draw(),
  { deep: true },
)

onMounted(() => {
  draw()
  if (typeof ResizeObserver !== 'undefined' && containerRef.value) {
    resizeObserver = new ResizeObserver(draw)
    resizeObserver.observe(containerRef.value)
  }
  if (typeof MutationObserver !== 'undefined') {
    themeObserver = new MutationObserver(draw)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  }
})

onBeforeUnmount(() => {
  if (resizeObserver) resizeObserver.disconnect()
  if (themeObserver) themeObserver.disconnect()
})
</script>

<template>
  <div class="y-line-chart">
    <div
      ref="containerRef"
      class="y-line-chart__stage"
      :style="{ height: `${height}px` }"
      @pointermove="onPointerMove"
      @pointerleave="onPointerLeave"
    >
      <canvas ref="canvasRef" class="y-line-chart__canvas"></canvas>

      <div
        v-if="hoverIndex >= 0 && hoverValues.length"
        class="y-line-chart__tooltip"
        :class="{ 'is-right': tooltipPos.alignRight }"
        :style="{ left: `${tooltipPos.x}px`, top: `${tooltipPos.y}px` }"
      >
        <div class="y-line-chart__tooltip-title">{{ hoverLabel }}</div>
        <div v-for="item in hoverValues" :key="item.key" class="y-line-chart__tooltip-row">
          <span class="y-line-chart__dot" :style="{ background: item.color }"></span>
          <span class="y-line-chart__name">{{ item.name }}</span>
          <strong class="y-line-chart__val">{{ item.value }}{{ unit }}</strong>
        </div>
      </div>
    </div>

    <div v-if="showLegend && normalizedSeries.length" class="y-line-chart__legend">
      <button
        v-for="item in normalizedSeries"
        :key="item.key"
        type="button"
        class="y-line-chart__legend-btn"
        :class="{ 'is-hidden': item.hidden }"
        @click="toggleSeries(item.key)"
      >
        <span class="y-line-chart__dot" :style="{ background: item.color }"></span>
        <span>{{ item.name }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.y-line-chart {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  min-width: 0;
}

.y-line-chart__stage {
  position: relative;
  width: 100%;
  min-width: 0;
  touch-action: pan-y;
}

.y-line-chart__canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.y-line-chart__tooltip {
  position: absolute;
  z-index: 4;
  min-width: 120px;
  padding: 8px 10px;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 10px;
  box-shadow: var(--shadow-md);
  pointer-events: none;
  transform: translateX(10px);
  font-size: 12px;
}

.y-line-chart__tooltip.is-right {
  transform: translateX(calc(-100% - 10px));
}

.y-line-chart__tooltip-title {
  margin-bottom: 4px;
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
}

.y-line-chart__tooltip-row {
  display: flex;
  align-items: center;
  gap: 6px;
  line-height: 1.5;
}

.y-line-chart__dot {
  display: inline-block;
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 999px;
}

.y-line-chart__name {
  color: var(--text-2);
}

.y-line-chart__val {
  margin-left: auto;
  color: var(--text);
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
}

.y-line-chart__legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.y-line-chart__legend-btn {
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
  font-weight: 550;
  transition: opacity 140ms var(--ease-out), border-color 140ms var(--ease-out);
}

.y-line-chart__legend-btn:hover {
  border-color: var(--border-strong);
}

.y-line-chart__legend-btn.is-hidden {
  opacity: 0.42;
  text-decoration: line-through;
}
</style>

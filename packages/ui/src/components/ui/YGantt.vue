<script setup>
import { computed, ref } from 'vue'

defineOptions({ name: 'YGantt' })

const props = defineProps({
  tasks: {
    type: Array,
    default: () => [],
  },
  startDate: { type: String, default: '' },
  endDate: { type: String, default: '' },
  showToday: { type: Boolean, default: true },
  today: { type: String, default: '' },
  rowHeight: { type: Number, default: 40 },
})

const emit = defineEmits(['select'])

const hoveredId = ref(null)

const DAY_MS = 86400000

function parseIso(str) {
  if (!str || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return null
  const [y, m, d] = str.split('-').map(Number)
  return Date.UTC(y, m - 1, d)
}

function fmtShort(ms) {
  const dt = new Date(ms)
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0')
  const d = String(dt.getUTCDate()).padStart(2, '0')
  return `${m}/${d}`
}

const range = computed(() => {
  let minMs = parseIso(props.startDate)
  let maxMs = parseIso(props.endDate)
  for (const t of props.tasks) {
    const s = parseIso(t.start)
    const e = parseIso(t.end)
    if (s !== null && (minMs === null || s < minMs)) minMs = s
    if (e !== null && (maxMs === null || e > maxMs)) maxMs = e
  }
  if (minMs === null || maxMs === null) {
    const now = Date.now()
    return { start: now, end: now + 7 * DAY_MS, days: 8 }
  }
  const start = minMs
  const end = Math.max(maxMs, start + DAY_MS)
  const days = Math.max(2, Math.round((end - start) / DAY_MS) + 1)
  return { start, end, days }
})

const ticks = computed(() => {
  const { start, days } = range.value
  const target = Math.min(days, 7)
  const step = Math.max(1, Math.floor((days - 1) / Math.max(1, target - 1)))
  const out = []
  for (let d = 0; d < days; d += step) {
    out.push({
      key: d,
      label: fmtShort(start + d * DAY_MS),
      left: (d / days) * 100,
    })
  }
  return out
})

const todayLeft = computed(() => {
  if (!props.showToday) return null
  let ms = parseIso(props.today)
  if (ms === null) {
    const now = new Date()
    ms = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  }
  const { start, days } = range.value
  const offset = (ms - start) / DAY_MS
  if (offset < 0 || offset > days) return null
  return ((offset + 0.5) / days) * 100
})

const TONE_MAP = {
  accent: { bg: 'var(--accent-soft)', fill: 'var(--accent)', border: 'var(--accent)' },
  success: { bg: 'rgba(43, 164, 113, 0.16)', fill: 'var(--green)', border: 'var(--green)' },
  warning: { bg: 'rgba(227, 115, 24, 0.18)', fill: 'var(--amber)', border: 'var(--amber)' },
  danger: { bg: 'rgba(213, 73, 65, 0.16)', fill: 'var(--red)', border: 'var(--red)' },
}

const rows = computed(() => {
  const { start, days } = range.value
  return props.tasks.map((task, idx) => {
    const s = parseIso(task.start) ?? start
    const e = Math.max(s, parseIso(task.end) ?? s)
    const startOff = Math.max(0, (s - start) / DAY_MS)
    const dur = Math.max(1, Math.round((e - s) / DAY_MS) + 1)
    const left = Math.min(98, (startOff / days) * 100)
    const width = Math.max(2, Math.min(100 - left, (dur / days) * 100))
    const progress = Math.max(0, Math.min(100, Number(task.progress) || 0))
    const tone = TONE_MAP[task.tone] || TONE_MAP.accent
    return {
      ...task,
      id: task.id ?? idx,
      left,
      width,
      progress,
      tone,
      rangeLabel: `${fmtShort(s)} - ${fmtShort(e)}`,
    }
  })
})
</script>

<template>
  <div class="y-gantt">
    <div class="y-gantt__scroll">
      <div class="y-gantt__inner">
        <!-- Header -->
        <div class="y-gantt__row y-gantt__head">
          <div class="y-gantt__task-col">Task</div>
          <div class="y-gantt__chart-col">
            <span
              v-for="tick in ticks"
              :key="tick.key"
              class="y-gantt__tick"
              :style="{ left: `${tick.left}%` }"
            >
              {{ tick.label }}
            </span>
          </div>
        </div>

        <!-- Body -->
        <div
          v-for="row in rows"
          :key="row.id"
          class="y-gantt__row"
          :style="{ height: `${rowHeight}px` }"
        >
          <div class="y-gantt__task-col">
            <span class="y-gantt__title">{{ row.title }}</span>
            <small v-if="row.assignee" class="y-gantt__assignee">{{ row.assignee }}</small>
          </div>
          <div class="y-gantt__chart-col">
            <span
              v-for="tick in ticks"
              :key="tick.key"
              class="y-gantt__grid-line"
              :style="{ left: `${tick.left}%` }"
              aria-hidden="true"
            ></span>
            <span
              v-if="todayLeft !== null"
              class="y-gantt__today"
              :style="{ left: `${todayLeft}%` }"
              aria-hidden="true"
            ></span>

            <button
              type="button"
              class="y-gantt__bar"
              :style="{
                left: `${row.left}%`,
                width: `${row.width}%`,
                background: row.tone.bg,
                borderColor: row.tone.border,
              }"
              :aria-label="`${row.title}: ${row.rangeLabel} (${row.progress}%)`"
              @pointerenter="hoveredId = row.id"
              @pointerleave="hoveredId = null"
              @click="emit('select', row)"
            >
              <span
                class="y-gantt__bar-fill"
                :style="{ width: `${row.progress}%`, background: row.tone.fill }"
              ></span>
              <span class="y-gantt__bar-label">{{ row.progress }}%</span>
              <span v-if="hoveredId === row.id" class="y-gantt__tip" role="tooltip">
                <strong>{{ row.title }}</strong>
                <span>{{ row.rangeLabel }} · {{ row.progress }}%</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.y-gantt {
  width: 100%;
  min-width: 0;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}

.y-gantt__scroll {
  overflow-x: auto;
  overflow-y: visible;
}

.y-gantt__inner {
  min-width: 520px;
}

.y-gantt__row {
  display: flex;
  align-items: stretch;
  border-bottom: 1px solid var(--hairline);
}

.y-gantt__row:last-child {
  border-bottom: 0;
}

.y-gantt__head {
  height: 34px;
  color: var(--text-3);
  background: var(--surface-2);
  border-bottom: 1px solid var(--border);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
}

.y-gantt__task-col {
  position: sticky;
  left: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex: 0 0 156px;
  padding: 0 12px;
  background: inherit;
  border-right: 1px solid var(--border);
  font-size: 12.5px;
}

.y-gantt__row:not(.y-gantt__head) .y-gantt__task-col {
  background: var(--surface);
}

.y-gantt__title {
  overflow: hidden;
  color: var(--text);
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.y-gantt__assignee {
  flex: none;
  color: var(--text-3);
  font-size: 11px;
}

.y-gantt__chart-col {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
}

.y-gantt__tick {
  position: absolute;
  top: 50%;
  padding-left: 6px;
  transform: translateY(-50%);
  white-space: nowrap;
}

.y-gantt__grid-line {
  position: absolute;
  top: 0;
  bottom: 0;
  border-left: 1px dashed var(--hairline);
  pointer-events: none;
}

.y-gantt__today {
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 1;
  border-left: 1.5px solid var(--red);
  pointer-events: none;
}

.y-gantt__bar {
  position: absolute;
  top: 50%;
  z-index: 2;
  display: flex;
  align-items: center;
  height: 22px;
  padding: 0;
  overflow: visible;
  border: 1px solid transparent;
  border-radius: 6px;
  cursor: pointer;
  transform: translateY(-50%);
  transition: transform 140ms var(--ease-out);
}

.y-gantt__bar:hover {
  z-index: 10;
  transform: translateY(-50%) scaleY(1.06);
}

.y-gantt__bar-fill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  border-radius: 5px;
  opacity: 0.9;
}

.y-gantt__bar-label {
  position: relative;
  z-index: 1;
  padding: 0 7px;
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 10.5px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  text-shadow: 0 0 4px var(--surface);
}

.y-gantt__tip {
  position: absolute;
  bottom: calc(100% + 6px);
  left: 50%;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px 9px;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  box-shadow: var(--shadow-md);
  font-family: var(--font-ui);
  font-size: 11.5px;
  line-height: 1.35;
  text-align: left;
  white-space: nowrap;
  pointer-events: none;
  transform: translateX(-50%);
}

.y-gantt__tip span {
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 11px;
}
</style>

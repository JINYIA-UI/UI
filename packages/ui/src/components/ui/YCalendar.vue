<script setup>
import { computed, ref, watch } from 'vue'

defineOptions({ name: 'YCalendar' })

const props = defineProps({
  modelValue: { type: String, default: '' },
  events: {
    type: Array,
    default: () => [],
  },
  locale: {
    type: String,
    default: 'zh',
    validator: (v) => ['zh', 'en'].includes(v),
  },
  compact: Boolean,
})

const emit = defineEmits(['update:modelValue', 'select'])

function pad2(n) {
  return String(n).padStart(2, '0')
}

function fmt(y, m, d) {
  return `${y}-${pad2(m + 1)}-${pad2(d)}`
}

function parseIso(str) {
  if (!str || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return null
  const [y, m, d] = str.split('-').map(Number)
  return { y, m: m - 1, d }
}

const init = parseIso(props.modelValue) || (() => {
  const n = new Date()
  return { y: n.getFullYear(), m: n.getMonth(), d: n.getDate() }
})()

const viewYear = ref(init.y)
const viewMonth = ref(init.m)

watch(
  () => props.modelValue,
  (val) => {
    const p = parseIso(val)
    if (p) {
      viewYear.value = p.y
      viewMonth.value = p.m
    }
  },
)

const todayStr = computed(() => {
  const n = new Date()
  return fmt(n.getFullYear(), n.getMonth(), n.getDate())
})

const weekdays = computed(() =>
  props.locale === 'en'
    ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    : ['一', '二', '三', '四', '五', '六', '日'],
)

const headerTitle = computed(() => {
  if (props.locale === 'en') {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    return `${months[viewMonth.value]} ${viewYear.value}`
  }
  return `${viewYear.value} 年 ${viewMonth.value + 1} 月`
})

const eventMap = computed(() => {
  const map = new Map()
  for (const ev of props.events) {
    if (!ev?.date) continue
    if (!map.has(ev.date)) map.set(ev.date, [])
    map.get(ev.date).push(ev)
  }
  return map
})

const cells = computed(() => {
  const first = new Date(viewYear.value, viewMonth.value, 1)
  const startDow = (first.getDay() + 6) % 7
  const daysInCur = new Date(viewYear.value, viewMonth.value + 1, 0).getDate()
  const daysInPrev = new Date(viewYear.value, viewMonth.value, 0).getDate()
  const out = []

  for (let i = startDow - 1; i >= 0; i--) {
    const d = daysInPrev - i
    const pm = viewMonth.value === 0 ? 11 : viewMonth.value - 1
    const py = viewMonth.value === 0 ? viewYear.value - 1 : viewYear.value
    const key = fmt(py, pm, d)
    out.push({ key, day: d, outside: true, events: eventMap.value.get(key) || [] })
  }
  for (let d = 1; d <= daysInCur; d++) {
    const key = fmt(viewYear.value, viewMonth.value, d)
    out.push({ key, day: d, outside: false, events: eventMap.value.get(key) || [] })
  }
  const rest = (7 - (out.length % 7)) % 7
  for (let d = 1; d <= rest; d++) {
    const nm = viewMonth.value === 11 ? 0 : viewMonth.value + 1
    const ny = viewMonth.value === 11 ? viewYear.value + 1 : viewYear.value
    const key = fmt(ny, nm, d)
    out.push({ key, day: d, outside: true, events: eventMap.value.get(key) || [] })
  }
  return out
})

function shiftMonth(delta) {
  let m = viewMonth.value + delta
  let y = viewYear.value
  while (m < 0) { m += 12; y -= 1 }
  while (m > 11) { m -= 12; y += 1 }
  viewYear.value = y
  viewMonth.value = m
}

function goToday() {
  const n = new Date()
  viewYear.value = n.getFullYear()
  viewMonth.value = n.getMonth()
  const key = fmt(n.getFullYear(), n.getMonth(), n.getDate())
  emit('update:modelValue', key)
  emit('select', key)
}

function pickCell(cell) {
  emit('update:modelValue', cell.key)
  emit('select', cell.key)
}
</script>

<template>
  <div class="y-cal" :class="{ 'is-compact': compact }">
    <div class="y-cal__head">
      <strong class="y-cal__title">{{ headerTitle }}</strong>
      <div class="y-cal__nav">
        <button type="button" class="y-cal__btn" aria-label="Previous year" @click="viewYear -= 1">«</button>
        <button type="button" class="y-cal__btn" aria-label="Previous month" @click="shiftMonth(-1)">‹</button>
        <button type="button" class="y-cal__today" @click="goToday">{{ locale === 'en' ? 'Today' : '今天' }}</button>
        <button type="button" class="y-cal__btn" aria-label="Next month" @click="shiftMonth(1)">›</button>
        <button type="button" class="y-cal__btn" aria-label="Next year" @click="viewYear += 1">»</button>
      </div>
    </div>

    <div class="y-cal__weekdays">
      <span v-for="w in weekdays" :key="w">{{ w }}</span>
    </div>

    <div class="y-cal__grid">
      <button
        v-for="cell in cells"
        :key="cell.key"
        type="button"
        class="y-cal__cell"
        :class="{
          'is-outside': cell.outside,
          'is-today': cell.key === todayStr,
          'is-selected': cell.key === modelValue,
        }"
        @click="pickCell(cell)"
      >
        <span class="y-cal__day">{{ cell.day }}</span>
        <span v-if="cell.events.length" class="y-cal__events">
          <span
            v-for="(ev, idx) in cell.events.slice(0, compact ? 1 : 2)"
            :key="idx"
            class="y-cal__pill"
            :class="`is-${ev.tone || 'info'}`"
          >
            {{ ev.title }}
          </span>
        </span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.y-cal {
  width: 100%;
  min-width: 0;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
}

.y-cal__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 14px;
  border-bottom: 1px solid var(--border);
}

.y-cal__title {
  color: var(--text);
  font-size: 14.5px;
  font-weight: 720;
}

.y-cal__nav {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.y-cal__btn,
.y-cal__today {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  min-width: 28px;
  padding: 0 8px;
  color: var(--text-2);
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 7px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 12px;
  font-weight: 600;
  transition: color 140ms var(--ease-out), border-color 140ms var(--ease-out);
}

.y-cal__btn:hover,
.y-cal__today:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.y-cal__weekdays {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  padding: 8px 0;
  color: var(--text-3);
  background: var(--bg);
  border-bottom: 1px solid var(--hairline);
  font-size: 11.5px;
  font-weight: 650;
  text-align: center;
}

.y-cal__grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
}

.y-cal__cell {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  min-height: 70px;
  padding: 7px 6px;
  color: var(--text);
  background: transparent;
  border: 0;
  border-right: 1px solid var(--hairline);
  border-bottom: 1px solid var(--hairline);
  cursor: pointer;
  text-align: left;
  font-family: var(--font-ui);
  min-width: 0;
  transition: background-color 120ms var(--ease-out);
}

.y-cal.is-compact .y-cal__cell {
  min-height: 48px;
  padding: 5px;
}

.y-cal__cell:nth-child(7n) {
  border-right: 0;
}

.y-cal__cell:hover {
  background: var(--surface-2);
}

.y-cal__cell.is-outside .y-cal__day {
  color: var(--text-3);
  opacity: 0.55;
}

.y-cal__day {
  display: inline-grid;
  place-items: center;
  min-width: 22px;
  height: 22px;
  padding: 0 5px;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-weight: 600;
}

.y-cal__cell.is-today .y-cal__day {
  color: var(--accent);
  background: var(--accent-soft);
}

.y-cal__cell.is-selected .y-cal__day {
  color: #fff;
  background: var(--accent);
}

.y-cal__events {
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  min-width: 0;
}

.y-cal__pill {
  overflow: hidden;
  padding: 1px 5px;
  border-radius: 4px;
  font-size: 10.5px;
  font-weight: 560;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.y-cal__pill.is-info {
  color: var(--accent-ink);
  background: var(--accent-soft);
}

.y-cal__pill.is-success {
  color: var(--green);
  background: rgba(43, 164, 113, 0.14);
}

.y-cal__pill.is-warning {
  color: var(--amber);
  background: rgba(227, 115, 24, 0.15);
}

.y-cal__pill.is-danger {
  color: var(--red);
  background: rgba(213, 73, 65, 0.14);
}
</style>

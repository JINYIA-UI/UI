<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

defineOptions({ name: 'YDatePicker' })

const props = defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  locale: {
    type: String,
    default: 'zh',
    validator: (v) => ['zh', 'en'].includes(v),
  },
  hint: { type: String, default: '' },
  error: { type: String, default: '' },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md'].includes(v),
  },
  clearable: Boolean,
  disabled: Boolean,
})

const emit = defineEmits(['update:modelValue', 'change', 'clear'])

const mounted = ref(false)
const open = ref(false)
const panelView = ref('date')
const triggerRef = ref(null)
const panelRef = ref(null)
const panelStyle = ref({})

const now = new Date()
const viewYear = ref(now.getFullYear())
const viewMonth = ref(now.getMonth())

const WEEKDAYS = computed(() =>
  props.locale === 'en'
    ? ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
    : ['一', '二', '三', '四', '五', '六', '日'],
)
const MONTHS = computed(() =>
  props.locale === 'en'
    ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((label, value) => ({ value, label }))
    : Array.from({ length: 12 }, (_, i) => ({ value: i, label: `${i + 1}月` })),
)
const resolvedPlaceholder = computed(() => props.placeholder || (props.locale === 'en' ? 'Select date' : '选择日期'))
const todayLabel = computed(() => (props.locale === 'en' ? 'Today' : '今天'))
const yearBtnLabel = computed(() => {
  if (panelView.value === 'year') return `${decadeStart.value} - ${decadeStart.value + 9}`
  return props.locale === 'en' ? String(viewYear.value) : `${viewYear.value}年`
})
const monthBtnLabel = computed(() =>
  props.locale === 'en' ? MONTHS.value[viewMonth.value]?.label : `${viewMonth.value + 1}月`,
)

const decadeStart = computed(() => Math.floor(viewYear.value / 10) * 10)
const yearCells = computed(() =>
  Array.from({ length: 12 }, (_, i) => {
    const year = decadeStart.value - 1 + i
    return { value: year, outside: i === 0 || i === 11 }
  }),
)

function pad2(n) {
  return String(n).padStart(2, '0')
}

function formatDate(y, m, d) {
  return `${y}-${pad2(m + 1)}-${pad2(d)}`
}

function parseDate(str) {
  if (!str || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return null
  const [y, m, d] = str.split('-').map(Number)
  const dt = new Date(y, m - 1, d)
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null
  return { y, m: m - 1, d }
}

const todayStr = computed(() => {
  const t = new Date()
  return formatDate(t.getFullYear(), t.getMonth(), t.getDate())
})

const monthLabel = computed(() => `${viewYear.value}年 ${pad2(viewMonth.value + 1)}月`)

const calendarCells = computed(() => {
  const firstDay = new Date(viewYear.value, viewMonth.value, 1)
  const startWeekday = (firstDay.getDay() + 6) % 7
  const daysInMonth = new Date(viewYear.value, viewMonth.value + 1, 0).getDate()
  const prevMonthDays = new Date(viewYear.value, viewMonth.value, 0).getDate()

  const cells = []
  for (let i = startWeekday - 1; i >= 0; i--) {
    const d = prevMonthDays - i
    const prevM = viewMonth.value === 0 ? 11 : viewMonth.value - 1
    const prevY = viewMonth.value === 0 ? viewYear.value - 1 : viewYear.value
    cells.push({
      key: `p-${d}`,
      day: d,
      value: formatDate(prevY, prevM, d),
      outside: true,
    })
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      key: `c-${d}`,
      day: d,
      value: formatDate(viewYear.value, viewMonth.value, d),
      outside: false,
    })
  }
  const rest = (7 - (cells.length % 7)) % 7
  for (let d = 1; d <= rest; d++) {
    const nextM = viewMonth.value === 11 ? 0 : viewMonth.value + 1
    const nextY = viewMonth.value === 11 ? viewYear.value + 1 : viewYear.value
    cells.push({
      key: `n-${d}`,
      day: d,
      value: formatDate(nextY, nextM, d),
      outside: true,
    })
  }
  return cells
})

function syncViewToValue() {
  const parsed = parseDate(props.modelValue)
  if (parsed) {
    viewYear.value = parsed.y
    viewMonth.value = parsed.m
  }
}

function updatePanelPosition() {
  if (typeof window === 'undefined' || !triggerRef.value) return
  const rect = triggerRef.value.getBoundingClientRect()
  const panelW = 280
  const panelH = 312
  const gap = 6
  const margin = 8
  const spaceBelow = window.innerHeight - rect.bottom - gap - margin
  const openUp = spaceBelow < panelH && rect.top > panelH
  const left = Math.max(margin, Math.min(rect.left, window.innerWidth - panelW - margin))

  panelStyle.value = {
    position: 'fixed',
    left: `${left}px`,
    width: `${panelW}px`,
    top: openUp ? 'auto' : `${rect.bottom + gap}px`,
    bottom: openUp ? `${window.innerHeight - rect.top + gap}px` : 'auto',
    zIndex: 90,
  }
}

function toggleOpen() {
  if (props.disabled) return
  open.value = !open.value
  if (open.value) {
    panelView.value = 'date'
    syncViewToValue()
    nextTick(updatePanelPosition)
  }
}

function closePanel() {
  open.value = false
}

function shiftYear(delta) {
  viewYear.value += panelView.value === 'year' ? delta * 10 : delta
}

function selectYear(year) {
  viewYear.value = year
  panelView.value = 'month'
}

function selectMonth(month) {
  viewMonth.value = month
  panelView.value = 'date'
}

function shiftMonth(delta) {
  let m = viewMonth.value + delta
  let y = viewYear.value
  if (m < 0) {
    m = 11
    y -= 1
  } else if (m > 11) {
    m = 0
    y += 1
  }
  viewMonth.value = m
  viewYear.value = y
}

function selectDay(cell) {
  emit('update:modelValue', cell.value)
  emit('change', cell.value)
  open.value = false
}

function pickToday() {
  const val = todayStr.value
  emit('update:modelValue', val)
  emit('change', val)
  open.value = false
}

function clearValue(e) {
  e.stopPropagation()
  emit('update:modelValue', '')
  emit('change', '')
  emit('clear')
}

function onPointerDown(e) {
  if (!open.value) return
  const target = e.target
  if (triggerRef.value?.contains(target) || panelRef.value?.contains(target)) return
  closePanel()
}

function onKeydown(e) {
  if (e.key === 'Escape' && open.value) {
    closePanel()
    triggerRef.value?.focus?.()
  }
}

function onViewportChange() {
  if (open.value) updatePanelPosition()
}

watch(() => props.modelValue, syncViewToValue)

onMounted(() => {
  mounted.value = true
  document.addEventListener('pointerdown', onPointerDown)
  document.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onViewportChange)
  window.addEventListener('scroll', onViewportChange, true)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onViewportChange)
  window.removeEventListener('scroll', onViewportChange, true)
})
</script>

<template>
  <div class="y-dp" :class="[`y-dp--${size}`, { 'is-disabled': disabled, 'is-invalid': Boolean(error) }]">
    <label v-if="label" class="y-dp__label" @click="toggleOpen">{{ label }}</label>

    <button
      ref="triggerRef"
      type="button"
      class="y-dp__trigger"
      :class="{ 'is-open': open }"
      :disabled="disabled"
      :aria-expanded="open"
      aria-haspopup="dialog"
      @click="toggleOpen"
    >
      <span class="y-dp__value" :class="{ 'is-placeholder': !modelValue }">
        {{ modelValue || resolvedPlaceholder }}
      </span>
      <span class="y-dp__right">
        <span
          v-if="clearable && modelValue && !disabled"
          class="y-dp__clear"
          role="button"
          tabindex="-1"
          aria-label="清空日期"
          @click="clearValue"
        >×</span>
        <span v-else class="y-dp__caret" aria-hidden="true"></span>
      </span>
    </button>

    <p v-if="error" class="y-dp__note y-dp__note--error" role="alert">{{ error }}</p>
    <p v-else-if="hint" class="y-dp__note">{{ hint }}</p>

    <Teleport v-if="mounted" to="body">
      <Transition name="y-dp-pop">
        <div
          v-if="open"
          ref="panelRef"
          class="y-dp__panel"
          :style="panelStyle"
          role="dialog"
          aria-label="选择日期"
        >
          <div class="y-dp__head">
            <div class="y-dp__nav-group">
              <button
                type="button"
                class="y-dp__nav"
                :aria-label="panelView === 'year' ? '前十年' : '上一年'"
                @click="shiftYear(-1)"
              >«</button>
              <button
                v-if="panelView === 'date'"
                type="button"
                class="y-dp__nav"
                aria-label="上个月"
                @click="shiftMonth(-1)"
              >‹</button>
            </div>

            <div class="y-dp__title-group">
              <button
                type="button"
                class="y-dp__title-btn"
                :class="{ 'is-active': panelView === 'year' }"
                @click="panelView = panelView === 'year' ? 'date' : 'year'"
              >
                {{ yearBtnLabel }}
              </button>
              <button
                v-if="panelView !== 'year'"
                type="button"
                class="y-dp__title-btn"
                :class="{ 'is-active': panelView === 'month' }"
                @click="panelView = panelView === 'month' ? 'date' : 'month'"
              >
                {{ monthBtnLabel }}
              </button>
            </div>

            <div class="y-dp__nav-group">
              <button
                v-if="panelView === 'date'"
                type="button"
                class="y-dp__nav"
                aria-label="下个月"
                @click="shiftMonth(1)"
              >›</button>
              <button
                type="button"
                class="y-dp__nav"
                :aria-label="panelView === 'year' ? '后十年' : '下一年'"
                @click="shiftYear(1)"
              >»</button>
            </div>
          </div>

          <div v-if="panelView === 'year'" class="y-dp__picker-grid">
            <button
              v-for="item in yearCells"
              :key="item.value"
              type="button"
              class="y-dp__picker-cell"
              :class="{
                'is-outside': item.outside,
                'is-selected': item.value === viewYear,
              }"
              @click="selectYear(item.value)"
            >
              {{ item.value }}
            </button>
          </div>

          <div v-else-if="panelView === 'month'" class="y-dp__picker-grid">
            <button
              v-for="m in MONTHS"
              :key="m.value"
              type="button"
              class="y-dp__picker-cell"
              :class="{ 'is-selected': m.value === viewMonth }"
              @click="selectMonth(m.value)"
            >
              {{ m.label }}
            </button>
          </div>

          <template v-else>
            <div class="y-dp__weekdays">
              <span v-for="w in WEEKDAYS" :key="w">{{ w }}</span>
            </div>

            <div class="y-dp__grid">
              <button
                v-for="cell in calendarCells"
                :key="cell.key"
                type="button"
                class="y-dp__day"
                :class="{
                  'is-outside': cell.outside,
                  'is-today': cell.value === todayStr,
                  'is-selected': cell.value === modelValue,
                }"
                @click="selectDay(cell)"
              >
                {{ cell.day }}
              </button>
            </div>
          </template>

          <div class="y-dp__foot">
            <button type="button" class="y-dp__today" @click="pickToday">{{ todayLabel }}</button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.y-dp {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.y-dp__label {
  color: var(--text);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.y-dp__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  height: 44px;
  padding: 0 14px;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 14px;
  text-align: left;
  transition: border-color 140ms var(--ease-out), box-shadow 140ms var(--ease-out);
}

.y-dp--sm .y-dp__trigger {
  height: 36px;
  padding: 0 12px;
  font-size: 13px;
}

.y-dp__trigger:hover:not(:disabled) {
  border-color: var(--accent);
}

.y-dp__trigger.is-open,
.y-dp__trigger:focus-visible {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

.y-dp.is-invalid .y-dp__trigger {
  border-color: var(--red);
}

.y-dp.is-disabled .y-dp__trigger {
  opacity: 0.55;
  cursor: not-allowed;
}

.y-dp__value.is-placeholder {
  color: var(--text-3);
}

.y-dp__right {
  display: inline-flex;
  align-items: center;
  flex: none;
}

.y-dp__clear {
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  color: var(--text-3);
  background: var(--surface-2);
  border-radius: 999px;
  font-size: 13px;
  line-height: 1;
}

.y-dp__clear:hover {
  color: var(--text);
}

.y-dp__caret {
  width: 7px;
  height: 7px;
  border-right: 1.6px solid var(--text-3);
  border-bottom: 1.6px solid var(--text-3);
  transform: translateY(-2px) rotate(45deg);
  transition: transform 160ms var(--ease-out);
}

.y-dp__trigger.is-open .y-dp__caret {
  transform: translateY(1px) rotate(-135deg);
}

.y-dp__note {
  margin: 0;
  color: var(--text-3);
  font-size: 12px;
}

.y-dp__note--error {
  color: var(--red);
}

.y-dp__panel {
  padding: 12px;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
}

.y-dp__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  margin-bottom: 8px;
}

.y-dp__nav-group,
.y-dp__title-group {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}

.y-dp__title-btn {
  padding: 4px 7px;
  color: var(--text);
  background: transparent;
  border: 0;
  border-radius: 7px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 13.5px;
  font-weight: 700;
  transition: color 120ms var(--ease-out), background-color 120ms var(--ease-out);
}

.y-dp__title-btn:hover,
.y-dp__title-btn.is-active {
  color: var(--accent);
  background: var(--accent-soft);
}

.y-dp__picker-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  padding: 10px 2px;
}

.y-dp__picker-cell {
  height: 38px;
  color: var(--text);
  background: transparent;
  border: 1px solid transparent;
  border-radius: 9px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 13px;
  font-weight: 550;
  font-variant-numeric: tabular-nums;
  transition: background-color 120ms var(--ease-out), color 120ms var(--ease-out);
}

.y-dp__picker-cell:hover {
  background: var(--surface-2);
}

.y-dp__picker-cell.is-outside {
  color: var(--text-3);
  opacity: 0.55;
}

.y-dp__picker-cell.is-selected {
  color: #ffffff;
  background: var(--accent);
  font-weight: 700;
}

.y-dp__nav {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  color: var(--text-2);
  background: transparent;
  border: 0;
  border-radius: 7px;
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
}

.y-dp__nav:hover {
  color: var(--accent);
  background: var(--accent-soft);
}

.y-dp__weekdays,
.y-dp__grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 2px;
  text-align: center;
}

.y-dp__weekdays span {
  padding: 4px 0;
  color: var(--text-3);
  font-size: 11.5px;
  font-weight: 600;
}

.y-dp__day {
  height: 32px;
  color: var(--text);
  background: transparent;
  border: 1px solid transparent;
  border-radius: 8px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
  transition: background-color 120ms var(--ease-out), color 120ms var(--ease-out);
}

.y-dp__day:hover {
  background: var(--surface-2);
}

.y-dp__day.is-outside {
  color: var(--text-3);
  opacity: 0.55;
}

.y-dp__day.is-today {
  border-color: var(--accent);
  color: var(--accent);
  font-weight: 700;
}

.y-dp__day.is-selected {
  color: #ffffff;
  background: var(--accent);
  border-color: var(--accent);
  font-weight: 700;
}

.y-dp__foot {
  display: flex;
  justify-content: flex-end;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--border);
}

.y-dp__today {
  padding: 4px 10px;
  color: var(--accent);
  background: transparent;
  border: 0;
  border-radius: 7px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 650;
}

.y-dp__today:hover {
  background: var(--accent-soft);
}

.y-dp-pop-enter-active,
.y-dp-pop-leave-active {
  transition: opacity 140ms var(--ease-out), transform 140ms var(--ease-out);
}

.y-dp-pop-enter-from,
.y-dp-pop-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>

<script setup>
import { computed, ref } from 'vue'

defineOptions({ name: 'YTable' })

const selectedKeys = defineModel('selectedKeys', { type: Array, default: () => [] })

const props = defineProps({
  columns: {
    type: Array,
    default: () => [],
  },
  rows: {
    type: Array,
    default: () => [],
  },
  rowKey: { type: String, default: 'id' },
  selectable: Boolean,
  striped: Boolean,
  compact: Boolean,
  hoverable: { type: Boolean, default: true },
  emptyText: { type: String, default: 'No records yet' },
})

const emit = defineEmits(['sort-change', 'selection-change'])

const sortKey = ref('')
const sortOrder = ref('') // '' | 'asc' | 'desc'

function keyFor(row, index) {
  if (row && props.rowKey && row[props.rowKey] !== undefined) {
    return row[props.rowKey]
  }
  return index
}

function cellStyle(col) {
  const style = {}
  if (col.width) style.width = col.width
  return style
}

const displayRows = computed(() => {
  if (!sortKey.value || !sortOrder.value) return props.rows
  const key = sortKey.value
  const dir = sortOrder.value === 'asc' ? 1 : -1
  return [...props.rows].sort((a, b) => {
    const va = a?.[key]
    const vb = b?.[key]
    if (va === vb) return 0
    if (va === undefined || va === null) return 1
    if (vb === undefined || vb === null) return -1
    if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir
    return String(va).localeCompare(String(vb), undefined, { numeric: true }) * dir
  })
})

function toggleSort(col) {
  if (!col.sortable) return
  if (sortKey.value !== col.key) {
    sortKey.value = col.key
    sortOrder.value = 'asc'
  } else if (sortOrder.value === 'asc') {
    sortOrder.value = 'desc'
  } else {
    sortKey.value = ''
    sortOrder.value = ''
  }
  emit('sort-change', { key: sortKey.value, order: sortOrder.value })
}

const allRowKeys = computed(() => displayRows.value.map((row, idx) => keyFor(row, idx)))

const allSelected = computed(() =>
  allRowKeys.value.length > 0 && allRowKeys.value.every((k) => selectedKeys.value.includes(k)),
)

const someSelected = computed(() =>
  !allSelected.value && allRowKeys.value.some((k) => selectedKeys.value.includes(k)),
)

function toggleAll() {
  const next = allSelected.value ? [] : [...allRowKeys.value]
  selectedKeys.value = next
  emit('selection-change', next)
}

function toggleRow(key) {
  const exists = selectedKeys.value.includes(key)
  const next = exists
    ? selectedKeys.value.filter((k) => k !== key)
    : [...selectedKeys.value, key]
  selectedKeys.value = next
  emit('selection-change', next)
}
</script>

<template>
  <div
    class="y-table-wrap"
    :class="{
      'is-striped': striped,
      'is-compact': compact,
      'is-hoverable': hoverable,
    }"
  >
    <div class="y-table-scroll">
      <table class="y-table">
        <thead>
          <tr>
            <th v-if="selectable" class="y-table__check-col" scope="col">
              <input
                type="checkbox"
                class="y-table__checkbox"
                :checked="allSelected"
                :indeterminate="someSelected"
                aria-label="Select all rows"
                @change="toggleAll"
              />
            </th>
            <th
              v-for="col in columns"
              :key="col.key"
              :class="[
                col.align ? `is-align-${col.align}` : '',
                col.sortable ? 'is-sortable' : '',
              ]"
              :style="cellStyle(col)"
              scope="col"
              @click="toggleSort(col)"
            >
              <span class="y-table__th-inner">
                <span>{{ col.label }}</span>
                <span v-if="col.sortable" class="y-table__sort" aria-hidden="true">
                  {{ sortKey === col.key ? (sortOrder === 'asc' ? '↑' : '↓') : '↕' }}
                </span>
              </span>
            </th>
          </tr>
        </thead>

        <tbody v-if="displayRows.length > 0">
          <tr
            v-for="(row, rowIndex) in displayRows"
            :key="keyFor(row, rowIndex)"
            :class="{ 'is-selected': selectable && selectedKeys.includes(keyFor(row, rowIndex)) }"
          >
            <td v-if="selectable" class="y-table__check-col">
              <input
                type="checkbox"
                class="y-table__checkbox"
                :checked="selectedKeys.includes(keyFor(row, rowIndex))"
                :aria-label="`Select row ${rowIndex + 1}`"
                @change="toggleRow(keyFor(row, rowIndex))"
              />
            </td>
            <td
              v-for="col in columns"
              :key="col.key"
              :class="[
                col.align ? `is-align-${col.align}` : '',
                col.mono ? 'is-mono' : '',
              ]"
            >
              <slot
                :name="`cell-${col.key}`"
                :row="row"
                :value="row[col.key]"
                :index="rowIndex"
              >
                {{ row[col.key] }}
              </slot>
            </td>
          </tr>
        </tbody>

        <tbody v-else>
          <tr class="y-table__empty-row">
            <td :colspan="Math.max(columns.length + (selectable ? 1 : 0), 1)" class="y-table__empty">
              <slot name="empty">{{ emptyText }}</slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.y-table-wrap {
  width: 100%;
  min-width: 0;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.y-table-scroll {
  width: 100%;
  overflow-x: auto;
}

.y-table {
  width: 100%;
  border-collapse: collapse;
  color: var(--text);
  font-size: 13px;
  line-height: 1.5;
  text-align: left;
}

.y-table thead th {
  padding: 12px 16px;
  color: var(--text-3);
  background: var(--bg-2);
  border-bottom: 1px solid var(--border);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.y-table thead th.is-sortable {
  cursor: pointer;
  user-select: none;
}

.y-table thead th.is-sortable:hover {
  color: var(--accent);
}

.y-table__th-inner {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.y-table__sort {
  font-size: 11px;
  opacity: 0.7;
}

.y-table__check-col {
  width: 40px;
  text-align: center !important;
  padding-right: 4px !important;
}

.y-table__checkbox {
  width: 15px;
  height: 15px;
  accent-color: var(--accent);
  cursor: pointer;
  vertical-align: middle;
}

.y-table tbody td {
  padding: 13px 16px;
  color: var(--text-2);
  border-bottom: 1px solid var(--hairline);
  vertical-align: middle;
  transition: background-color 140ms var(--ease-out), color 140ms var(--ease-out);
}

.y-table tbody tr:last-child td {
  border-bottom: 0;
}

.y-table tbody tr.is-selected td {
  background: var(--accent-soft);
}

.y-table-wrap.is-compact .y-table thead th {
  padding: 9px 12px;
}

.y-table-wrap.is-compact .y-table tbody td {
  padding: 9px 12px;
  font-size: 12.5px;
}

.y-table-wrap.is-striped .y-table tbody tr:nth-child(even) td {
  background: var(--bg-2);
}

.y-table-wrap.is-hoverable .y-table tbody tr:not(.y-table__empty-row):hover td {
  background: var(--accent-soft);
  color: var(--text);
}

.y-table .is-align-center {
  text-align: center;
}

.y-table .is-align-right {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.y-table .is-mono {
  color: var(--accent-ink);
  font-family: var(--font-mono);
  font-size: 12px;
}

.y-table__empty {
  padding: 36px 16px !important;
  color: var(--text-3) !important;
  text-align: center;
}
</style>

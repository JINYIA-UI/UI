<script setup>
defineOptions({ name: 'YTable' })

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
  striped: Boolean,
  compact: Boolean,
  hoverable: { type: Boolean, default: true },
  emptyText: { type: String, default: 'No records yet' },
})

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
            <th
              v-for="col in columns"
              :key="col.key"
              :class="[col.align ? `is-align-${col.align}` : '']"
              :style="cellStyle(col)"
              scope="col"
            >
              {{ col.label }}
            </th>
          </tr>
        </thead>

        <tbody v-if="rows.length > 0">
          <tr v-for="(row, rowIndex) in rows" :key="keyFor(row, rowIndex)">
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
            <td :colspan="Math.max(columns.length, 1)" class="y-table__empty">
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

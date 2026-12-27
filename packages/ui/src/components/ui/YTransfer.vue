<script setup>
import { computed, ref } from 'vue'

defineOptions({ name: 'YTransfer' })

const props = defineProps({
  modelValue: {
    type: Array,
    default: () => [],
  },
  items: {
    type: Array,
    default: () => [],
  },
  titles: {
    type: Array,
    default: () => ['Available', 'Selected'],
  },
  filterable: Boolean,
  filterPlaceholder: { type: String, default: 'Filter...' },
  emptyText: { type: String, default: 'No items' },
})

const emit = defineEmits(['update:modelValue', 'change'])

const leftSearch = ref('')
const rightSearch = ref('')
const leftChecked = ref([])
const rightChecked = ref([])

const targetSet = computed(() => new Set(props.modelValue))

const sourceItems = computed(() => props.items.filter((it) => !targetSet.value.has(it.key)))
const targetItems = computed(() => props.items.filter((it) => targetSet.value.has(it.key)))

function filterList(list, kw) {
  const q = kw.trim().toLowerCase()
  if (!q) return list
  return list.filter((it) =>
    [it.label, it.description, String(it.key)].filter(Boolean).some((f) => f.toLowerCase().includes(q)),
  )
}

const filteredSource = computed(() => filterList(sourceItems.value, leftSearch.value))
const filteredTarget = computed(() => filterList(targetItems.value, rightSearch.value))

const sourceEnabled = computed(() => filteredSource.value.filter((it) => !it.disabled).map((it) => it.key))
const targetEnabled = computed(() => filteredTarget.value.filter((it) => !it.disabled).map((it) => it.key))

const allLeftChecked = computed(
  () => sourceEnabled.value.length > 0 && sourceEnabled.value.every((k) => leftChecked.value.includes(k)),
)
const allRightChecked = computed(
  () => targetEnabled.value.length > 0 && targetEnabled.value.every((k) => rightChecked.value.includes(k)),
)

function toggleAll(side) {
  if (side === 'left') {
    leftChecked.value = allLeftChecked.value ? [] : [...sourceEnabled.value]
  } else {
    rightChecked.value = allRightChecked.value ? [] : [...targetEnabled.value]
  }
}

function toggleKey(side, key, disabled) {
  if (disabled) return
  const target = side === 'left' ? leftChecked : rightChecked
  if (target.value.includes(key)) {
    target.value = target.value.filter((k) => k !== key)
  } else {
    target.value = [...target.value, key]
  }
}

function moveRight() {
  if (!leftChecked.value.length) return
  const next = Array.from(new Set([...props.modelValue, ...leftChecked.value]))
  leftChecked.value = []
  emit('update:modelValue', next)
  emit('change', next)
}

function moveLeft() {
  if (!rightChecked.value.length) return
  const removeSet = new Set(rightChecked.value)
  const next = props.modelValue.filter((k) => !removeSet.has(k))
  rightChecked.value = []
  emit('update:modelValue', next)
  emit('change', next)
}
</script>

<template>
  <div class="y-transfer">
    <!-- Source panel -->
    <div class="y-transfer__panel">
      <div class="y-transfer__head">
        <label class="y-transfer__check-label">
          <input
            type="checkbox"
            class="y-transfer__cb"
            :checked="allLeftChecked"
            :disabled="!sourceEnabled.length"
            @change="toggleAll('left')"
          />
          <span>{{ titles[0] || 'Available' }}</span>
        </label>
        <span class="y-transfer__count">{{ leftChecked.length }}/{{ sourceItems.length }}</span>
      </div>
      <div v-if="filterable" class="y-transfer__search">
        <input v-model="leftSearch" type="text" :placeholder="filterPlaceholder" />
      </div>
      <div class="y-transfer__list">
        <button
          v-for="item in filteredSource"
          :key="String(item.key)"
          type="button"
          class="y-transfer__item"
          :class="{ 'is-checked': leftChecked.includes(item.key), 'is-disabled': item.disabled }"
          :disabled="item.disabled"
          @click="toggleKey('left', item.key, item.disabled)"
        >
          <input
            type="checkbox"
            class="y-transfer__cb"
            :checked="leftChecked.includes(item.key)"
            :disabled="item.disabled"
            tabindex="-1"
            @click.stop="toggleKey('left', item.key, item.disabled)"
          />
          <span class="y-transfer__item-text">
            <strong>{{ item.label }}</strong>
            <small v-if="item.description">{{ item.description }}</small>
          </span>
        </button>
        <p v-if="!filteredSource.length" class="y-transfer__empty">{{ emptyText }}</p>
      </div>
    </div>

    <!-- Actions -->
    <div class="y-transfer__actions">
      <button
        type="button"
        class="y-transfer__btn"
        :disabled="!leftChecked.length"
        aria-label="Move selected right"
        @click="moveRight"
      >
        →
      </button>
      <button
        type="button"
        class="y-transfer__btn"
        :disabled="!rightChecked.length"
        aria-label="Move selected left"
        @click="moveLeft"
      >
        ←
      </button>
    </div>

    <!-- Target panel -->
    <div class="y-transfer__panel">
      <div class="y-transfer__head">
        <label class="y-transfer__check-label">
          <input
            type="checkbox"
            class="y-transfer__cb"
            :checked="allRightChecked"
            :disabled="!targetEnabled.length"
            @change="toggleAll('right')"
          />
          <span>{{ titles[1] || 'Selected' }}</span>
        </label>
        <span class="y-transfer__count">{{ rightChecked.length }}/{{ targetItems.length }}</span>
      </div>
      <div v-if="filterable" class="y-transfer__search">
        <input v-model="rightSearch" type="text" :placeholder="filterPlaceholder" />
      </div>
      <div class="y-transfer__list">
        <button
          v-for="item in filteredTarget"
          :key="String(item.key)"
          type="button"
          class="y-transfer__item"
          :class="{ 'is-checked': rightChecked.includes(item.key), 'is-disabled': item.disabled }"
          :disabled="item.disabled"
          @click="toggleKey('right', item.key, item.disabled)"
        >
          <input
            type="checkbox"
            class="y-transfer__cb"
            :checked="rightChecked.includes(item.key)"
            :disabled="item.disabled"
            tabindex="-1"
            @click.stop="toggleKey('right', item.key, item.disabled)"
          />
          <span class="y-transfer__item-text">
            <strong>{{ item.label }}</strong>
            <small v-if="item.description">{{ item.description }}</small>
          </span>
        </button>
        <p v-if="!filteredTarget.length" class="y-transfer__empty">{{ emptyText }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.y-transfer {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  width: 100%;
  min-width: 0;
}

.y-transfer__panel {
  display: flex;
  flex-direction: column;
  height: 248px;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  min-width: 0;
}

.y-transfer__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 38px;
  padding: 0 12px;
  background: var(--surface-2);
  border-bottom: 1px solid var(--border);
  font-size: 12.5px;
  font-weight: 650;
  color: var(--text);
}

.y-transfer__check-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  min-width: 0;
}

.y-transfer__cb {
  width: 14px;
  height: 14px;
  margin: 0;
  accent-color: var(--accent);
  cursor: pointer;
}

.y-transfer__count {
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}

.y-transfer__search {
  padding: 8px 10px 6px;
  border-bottom: 1px solid var(--hairline);
}

.y-transfer__search input {
  width: 100%;
  height: 30px;
  padding: 0 10px;
  color: var(--text);
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 8px;
  font-family: var(--font-ui);
  font-size: 12px;
  outline: none;
}

.y-transfer__search input:focus {
  border-color: var(--accent);
}

.y-transfer__list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 6px;
}

.y-transfer__item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 7px 8px;
  color: inherit;
  background: transparent;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-ui);
  transition: background-color 120ms var(--ease-out);
}

.y-transfer__item:hover:not(:disabled) {
  background: var(--surface-2);
}

.y-transfer__item.is-checked {
  background: var(--accent-soft);
}

.y-transfer__item.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.y-transfer__item-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.y-transfer__item-text strong {
  overflow: hidden;
  color: var(--text);
  font-size: 12.5px;
  font-weight: 560;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.y-transfer__item-text small {
  overflow: hidden;
  color: var(--text-3);
  font-size: 11px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.y-transfer__empty {
  margin: 28px 0;
  color: var(--text-3);
  font-size: 12px;
  text-align: center;
}

.y-transfer__actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.y-transfer__btn {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  color: var(--surface);
  background: var(--accent);
  border: 0;
  border-radius: 9px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 700;
  transition: opacity 140ms var(--ease-out), background-color 140ms var(--ease-out);
}

.y-transfer__btn:hover:not(:disabled) {
  background: var(--accent-hover);
}

.y-transfer__btn:disabled {
  color: var(--text-3);
  background: var(--surface-2);
  border: 1px solid var(--border);
  cursor: not-allowed;
}

@media (max-width: 600px) {
  .y-transfer {
    grid-template-columns: minmax(0, 1fr);
  }

  .y-transfer__actions {
    flex-direction: row;
    justify-content: center;
  }

  .y-transfer__btn {
    transform: rotate(90deg);
  }
}
</style>

<script setup>
import { computed, ref } from 'vue'

defineOptions({ name: 'YBarChart' })

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
  direction: {
    type: String,
    default: 'vertical',
    validator: (v) => ['vertical', 'horizontal'].includes(v),
  },
  height: { type: Number, default: 200 },
  showValues: { type: Boolean, default: true },
  showGrid: { type: Boolean, default: true },
  unit: { type: String, default: '' },
  clickable: Boolean,
})

const emit = defineEmits(['select'])

const activeIdx = ref(-1)

const maxVal = computed(() => {
  const m = props.items.reduce((acc, item) => Math.max(acc, Number(item.value) || 0), 0)
  return m > 0 ? m : 1
})

function pctOf(val) {
  const num = Math.max(0, Number(val) || 0)
  return Math.max(2, Math.min(100, (num / maxVal.value) * 100))
}

function onSelect(item, idx) {
  if (!props.clickable) return
  emit('select', item, idx)
}
</script>

<template>
  <div v-if="direction === 'horizontal'" class="y-bar-h">
    <button
      v-for="(item, idx) in items"
      :key="item.label || idx"
      type="button"
      class="y-bar-h__row"
      :class="{ 'is-clickable': clickable, 'is-active': activeIdx === idx }"
      @pointerenter="activeIdx = idx"
      @pointerleave="activeIdx = -1"
      @click="onSelect(item, idx)"
    >
      <div class="y-bar-h__meta">
        <span class="y-bar-h__label">{{ item.label }}</span>
        <span v-if="showValues" class="y-bar-h__val">
          {{ item.value }}{{ unit }}
          <small v-if="item.note">{{ item.note }}</small>
        </span>
      </div>
      <div class="y-bar-h__track">
        <span
          class="y-bar-h__fill"
          :style="{ width: `${pctOf(item.value)}%`, background: item.color || 'var(--accent)' }"
        ></span>
      </div>
    </button>
  </div>

  <div v-else class="y-bar-v" :style="{ height: `${height}px` }">
    <div v-if="showGrid" class="y-bar-v__grid" aria-hidden="true">
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </div>

    <div class="y-bar-v__cols">
      <button
        v-for="(item, idx) in items"
        :key="item.label || idx"
        type="button"
        class="y-bar-v__col"
        :class="{ 'is-clickable': clickable, 'is-active': activeIdx === idx }"
        @pointerenter="activeIdx = idx"
        @pointerleave="activeIdx = -1"
        @click="onSelect(item, idx)"
      >
        <div class="y-bar-v__slot">
          <span v-if="showValues" class="y-bar-v__val">{{ item.value }}{{ unit }}</span>
          <span
            class="y-bar-v__bar"
            :style="{ height: `${pctOf(item.value)}%`, background: item.color || 'var(--accent)' }"
          ></span>
        </div>
        <span class="y-bar-v__label">{{ item.label }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
/* ---------- Vertical columns ---------- */
.y-bar-v {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  padding-top: 20px;
}

.y-bar-v__grid {
  position: absolute;
  inset: 20px 0 26px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  pointer-events: none;
}

.y-bar-v__grid span {
  border-top: 1px dashed var(--border);
}

.y-bar-v__grid span:last-child {
  border-top-style: solid;
}

.y-bar-v__cols {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  gap: 10px;
  flex: 1 1 auto;
  min-height: 0;
}

.y-bar-v__col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  flex: 1 1 0;
  height: 100%;
  min-width: 0;
  padding: 0;
  color: inherit;
  background: transparent;
  border: 0;
  cursor: default;
  font-family: var(--font-ui);
}

.y-bar-v__col.is-clickable {
  cursor: pointer;
}

.y-bar-v__slot {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  flex: 1 1 auto;
  width: 100%;
  min-height: 0;
}

.y-bar-v__val {
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  transition: color 140ms var(--ease-out);
}

.y-bar-v__bar {
  width: 100%;
  max-width: 34px;
  min-height: 4px;
  border-radius: 6px 6px 2px 2px;
  transition: height 260ms var(--ease-out), opacity 140ms var(--ease-out), transform 140ms var(--ease-out);
}

.y-bar-v__col.is-active .y-bar-v__val {
  color: var(--text);
}

.y-bar-v__col.is-active .y-bar-v__bar {
  opacity: 0.88;
  transform: translateY(-2px);
}

.y-bar-v__label {
  max-width: 100%;
  overflow: hidden;
  color: var(--text-3);
  font-size: 11.5px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ---------- Horizontal ranking bars ---------- */
.y-bar-h {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  min-width: 0;
}

.y-bar-h__row {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
  padding: 0;
  color: inherit;
  background: transparent;
  border: 0;
  cursor: default;
  text-align: left;
  font-family: var(--font-ui);
}

.y-bar-h__row.is-clickable {
  cursor: pointer;
}

.y-bar-h__meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}

.y-bar-h__label {
  color: var(--text-2);
  font-size: 12.5px;
  font-weight: 550;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.y-bar-h__val {
  flex: none;
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

.y-bar-h__val small {
  margin-left: 4px;
  color: var(--text-3);
  font-weight: 500;
}

.y-bar-h__track {
  width: 100%;
  height: 10px;
  overflow: hidden;
  background: var(--surface-2);
  border-radius: 999px;
}

.y-bar-h__fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  transition: width 260ms var(--ease-out), opacity 140ms var(--ease-out);
}

.y-bar-h__row.is-active .y-bar-h__fill {
  opacity: 0.85;
}
</style>

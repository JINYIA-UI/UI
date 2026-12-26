<script>
let tabsSequence = 0
</script>

<script setup>
import { computed, nextTick, onBeforeUnmount, onBeforeUpdate, onMounted, ref, watch } from 'vue'

defineOptions({ name: 'YTabs' })

const props = defineProps({
  modelValue: { type: [String, Number], required: true },
  items: { type: Array, required: true },
  label: { type: String, default: '选项卡' },
})

const emit = defineEmits(['update:modelValue', 'change'])

const uid = `y-tabs-${++tabsSequence}`
const listRef = ref(null)
const tabRefs = ref([])
const markReady = ref(false)
const markStyle = ref({ display: 'none', transform: 'translateX(0px)', width: '0px' })
let resizeObserver = null

const activeIndex = computed(() =>
  props.items.findIndex((item) => item.value === props.modelValue),
)

function tabId(index) {
  return `${uid}-tab-${index}`
}

function panelId(index) {
  return `${uid}-panel-${index}`
}

function setTabRef(element, index) {
  if (element) tabRefs.value[index] = element
}

function updateMark() {
  nextTick(() => {
    const idx = activeIndex.value
    const active = idx >= 0 ? tabRefs.value[idx] : null
    if (!active || active.offsetWidth <= 0) {
      markStyle.value = { display: 'none', transform: 'translateX(0px)', width: '0px' }
      return
    }

    markStyle.value = {
      display: 'block',
      transform: `translateX(${active.offsetLeft}px)`,
      width: `${active.offsetWidth}px`,
    }
  })
}

function select(item) {
  if (!item || item.disabled || item.value === props.modelValue) return
  emit('update:modelValue', item.value)
  emit('change', item.value)
}

function findEnabledIndex(start, step) {
  const len = props.items.length
  if (!len) return -1
  let idx = start
  for (let i = 0; i < len; i += 1) {
    idx = (idx + step + len) % len
    if (!props.items[idx]?.disabled) return idx
  }
  return -1
}

function onKeydown(event, index) {
  const lastIndex = props.items.length - 1
  let nextIndex = -1

  if (event.key === 'ArrowRight') nextIndex = findEnabledIndex(index, 1)
  else if (event.key === 'ArrowLeft') nextIndex = findEnabledIndex(index, -1)
  else if (event.key === 'Home') nextIndex = findEnabledIndex(-1, 1)
  else if (event.key === 'End') nextIndex = findEnabledIndex(lastIndex + 1, -1)
  else return

  event.preventDefault()
  if (nextIndex === -1) return
  const nextItem = props.items[nextIndex]
  if (!nextItem) return

  select(nextItem)
  nextTick(() => tabRefs.value[nextIndex]?.focus())
}

onBeforeUpdate(() => {
  tabRefs.value = []
})

watch(() => props.modelValue, updateMark)
watch(() => props.items, updateMark, { deep: true, flush: 'post' })

onMounted(() => {
  updateMark()
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      markReady.value = true
    })
  })

  if (typeof ResizeObserver !== 'undefined' && listRef.value) {
    resizeObserver = new ResizeObserver(updateMark)
    resizeObserver.observe(listRef.value)
  }

  if (document.fonts?.ready) {
    document.fonts.ready.then(updateMark)
  }
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
})
</script>

<template>
  <div class="y-tabs">
    <div class="y-tabs__scroller">
      <div ref="listRef" class="y-tabs__list" role="tablist" :aria-label="label">
        <span
          class="y-tabs__mark"
          :class="{ 'is-ready': markReady }"
          :style="markStyle"
          aria-hidden="true"
        ></span>

        <button
          v-for="(item, index) in items"
          :id="tabId(index)"
          :key="item.value"
          :ref="(element) => setTabRef(element, index)"
          type="button"
          role="tab"
          class="y-tabs__tab"
          :class="{ 'is-active': item.value === modelValue, 'is-disabled': item.disabled }"
          :disabled="item.disabled"
          :aria-selected="item.value === modelValue"
          :aria-controls="panelId(index)"
          :tabindex="item.value === modelValue ? 0 : -1"
          @click="select(item)"
          @keydown="onKeydown($event, index)"
        >
          <span class="y-tabs__label">{{ item.label }}</span>
          <span v-if="item.meta !== undefined && item.meta !== null" class="y-tabs__meta">
            {{ item.meta }}
          </span>
        </button>
      </div>
    </div>

    <div v-if="$slots.default || $slots[String(modelValue)]" class="y-tabs__panels">
      <div
        :id="panelId(Math.max(activeIndex, 0))"
        :key="modelValue"
        class="y-tabs__panel"
        role="tabpanel"
        :aria-labelledby="tabId(Math.max(activeIndex, 0))"
        :tabindex="0"
      >
        <slot v-if="$slots[String(modelValue)]" :name="String(modelValue)" :active="modelValue" />
        <slot v-else :active="modelValue" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.y-tabs {
  min-width: 0;
}

.y-tabs__scroller {
  max-width: 100%;
  overflow-x: auto;
  scrollbar-width: none;
}

.y-tabs__scroller::-webkit-scrollbar {
  display: none;
}

.y-tabs__list {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  max-width: 100%;
  padding: 4px;
  background: var(--surface-2);
  border-radius: 13px;
}

.y-tabs__mark {
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 0;
  z-index: 0;
  background: var(--tab-pill);
  border-radius: 10px;
  box-shadow: 0 1px 5px rgba(25, 26, 29, 0.1);
  pointer-events: none;
}

.y-tabs__mark.is-ready {
  transition:
    transform 260ms cubic-bezier(0.32, 0.72, 0, 1),
    width 260ms cubic-bezier(0.32, 0.72, 0, 1);
}

.y-tabs__tab {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  flex: none;
  gap: 5px;
  height: 34px;
  padding: 0 14px;
  color: var(--text-3);
  background: transparent;
  border: 0;
  border-radius: 10px;
  cursor: pointer;
  transition: color 180ms ease;
}

.y-tabs__tab:hover:not(:disabled) {
  color: var(--text-2);
}

.y-tabs__tab.is-active {
  color: var(--text);
}

.y-tabs__tab.is-disabled,
.y-tabs__tab:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.y-tabs__tab:focus-visible {
  outline-offset: -1px;
}

.y-tabs__label {
  font-family: var(--font-ui);
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
}

.y-tabs__tab.is-active .y-tabs__label {
  font-weight: 700;
}

.y-tabs__meta {
  color: var(--text-3);
  font-family: var(--font-ui);
  font-size: 11px;
  font-weight: 400;
  line-height: 1;
}

.y-tabs__tab.is-active .y-tabs__meta {
  color: var(--accent);
}

.y-tabs__panels {
  min-width: 0;
}

.y-tabs__panel {
  padding-top: 16px;
  border-radius: 12px;
}

.y-tabs__panel:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 4px;
}
</style>

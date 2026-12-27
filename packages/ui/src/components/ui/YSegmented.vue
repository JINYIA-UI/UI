<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

defineOptions({ name: 'YSegmented' })

const props = defineProps({
  modelValue: { type: [String, Number], default: '' },
  options: {
    type: Array,
    default: () => [],
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md'].includes(v),
  },
  block: Boolean,
  disabled: Boolean,
  label: { type: String, default: 'Segmented control' },
})

const emit = defineEmits(['update:modelValue', 'change'])

const groupRef = ref(null)
const btnRefs = ref([])
const thumbStyle = ref({ opacity: '0', width: '0px', transform: 'translateX(0px)' })

let resizeObserver = null

const normalizedOptions = computed(() =>
  props.options.map((opt) =>
    typeof opt === 'string' || typeof opt === 'number'
      ? { value: opt, label: String(opt), disabled: false }
      : { value: opt.value, label: opt.label ?? String(opt.value), disabled: Boolean(opt.disabled) },
  ),
)

const activeIndex = computed(() =>
  normalizedOptions.value.findIndex((item) => item.value === props.modelValue),
)

function updateThumb() {
  const idx = activeIndex.value
  const el = btnRefs.value[idx]
  if (!el || idx < 0) {
    thumbStyle.value = { opacity: '0', width: '0px', transform: 'translateX(0px)' }
    return
  }
  thumbStyle.value = {
    opacity: '1',
    width: `${el.offsetWidth}px`,
    transform: `translateX(${el.offsetLeft}px)`,
  }
}

function selectItem(item) {
  if (props.disabled || item.disabled || item.value === props.modelValue) return
  emit('update:modelValue', item.value)
  emit('change', item.value)
}

function onKeydown(e, idx) {
  if (props.disabled) return
  const list = normalizedOptions.value
  if (!list.length) return
  let dir = 0
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') dir = 1
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') dir = -1
  else return
  e.preventDefault()
  for (let step = 1; step <= list.length; step++) {
    const nextIdx = (idx + dir * step + list.length) % list.length
    if (!list[nextIdx].disabled) {
      selectItem(list[nextIdx])
      btnRefs.value[nextIdx]?.focus?.()
      break
    }
  }
}

function setBtnRef(el, idx) {
  btnRefs.value[idx] = el
}

watch(
  () => [props.modelValue, props.options, props.size, props.block],
  () => nextTick(updateThumb),
  { deep: true },
)

onMounted(() => {
  nextTick(updateThumb)
  if (typeof ResizeObserver !== 'undefined' && groupRef.value) {
    resizeObserver = new ResizeObserver(updateThumb)
    resizeObserver.observe(groupRef.value)
  }
})

onBeforeUnmount(() => {
  if (resizeObserver) resizeObserver.disconnect()
})
</script>

<template>
  <div
    ref="groupRef"
    class="y-segmented"
    :class="[`is-${size}`, { 'is-block': block, 'is-disabled': disabled }]"
    role="radiogroup"
    :aria-label="label"
  >
    <span class="y-segmented__thumb" :style="thumbStyle" aria-hidden="true"></span>
    <button
      v-for="(item, idx) in normalizedOptions"
      :key="String(item.value)"
      :ref="(el) => setBtnRef(el, idx)"
      type="button"
      role="radio"
      class="y-segmented__item"
      :class="{
        'is-active': item.value === modelValue,
        'is-disabled': disabled || item.disabled,
      }"
      :aria-checked="item.value === modelValue"
      :disabled="disabled || item.disabled"
      :tabindex="item.value === modelValue || (activeIndex < 0 && idx === 0) ? 0 : -1"
      @click="selectItem(item)"
      @keydown="onKeydown($event, idx)"
    >
      {{ item.label }}
    </button>
  </div>
</template>

<style scoped>
.y-segmented {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 3px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 10px;
  user-select: none;
}

.y-segmented.is-block {
  display: flex;
  width: 100%;
}

.y-segmented.is-disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.y-segmented__thumb {
  position: absolute;
  top: 3px;
  bottom: 3px;
  left: 0;
  z-index: 0;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 7px;
  pointer-events: none;
  transition: transform 200ms var(--ease-out), width 200ms var(--ease-out), opacity 140ms var(--ease-out);
}

.y-segmented__item {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 30px;
  padding: 0 13px;
  color: var(--text-2);
  background: transparent;
  border: 0;
  border-radius: 7px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 13px;
  font-weight: 560;
  white-space: nowrap;
  transition: color 140ms var(--ease-out);
}

.y-segmented.is-sm .y-segmented__item {
  height: 26px;
  padding: 0 10px;
  font-size: 12px;
}

.y-segmented.is-block .y-segmented__item {
  flex: 1 1 0;
}

.y-segmented__item:hover:not(:disabled):not(.is-active) {
  color: var(--text);
}

.y-segmented__item.is-active {
  color: var(--accent);
  font-weight: 680;
}

.y-segmented__item:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}

.y-segmented__item:focus-visible {
  outline: 2px solid var(--focus);
  outline-offset: 1px;
}
</style>

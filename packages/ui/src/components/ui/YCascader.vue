<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId } from 'vue'

defineOptions({ name: 'YCascader' })

const props = defineProps({
  modelValue: {
    type: Array,
    default: () => [],
  },
  options: {
    type: Array,
    default: () => [],
  },
  label: { type: String, default: '' },
  placeholder: { type: String, default: 'Select' },
  separator: { type: String, default: ' / ' },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md'].includes(v),
  },
  clearable: Boolean,
  disabled: Boolean,
  hint: { type: String, default: '' },
  error: { type: String, default: '' },
})

const emit = defineEmits(['update:modelValue', 'change'])

const controlId = useId()
const mounted = ref(false)
const open = ref(false)
const triggerRef = ref(null)
const panelRef = ref(null)
const panelStyle = ref({})
const activePath = ref([])

function resolvePathNodes(values) {
  const nodes = []
  let list = props.options
  for (const val of values || []) {
    const found = (list || []).find((n) => n.value === val)
    if (!found) break
    nodes.push(found)
    list = found.children || []
  }
  return nodes
}

const displayText = computed(() => {
  const nodes = resolvePathNodes(props.modelValue)
  if (!nodes.length) return ''
  return nodes.map((n) => n.label).join(props.separator)
})

const columns = computed(() => {
  const cols = [props.options]
  let list = props.options
  for (const val of activePath.value) {
    const found = (list || []).find((n) => n.value === val)
    if (!found || !Array.isArray(found.children) || !found.children.length) break
    cols.push(found.children)
    list = found.children
  }
  return cols
})

function updatePosition() {
  if (!triggerRef.value || typeof window === 'undefined') return
  const rect = triggerRef.value.getBoundingClientRect()
  const top = rect.bottom + 6
  const maxRight = window.innerWidth - 12
  let left = rect.left
  const estWidth = Math.min(540, columns.value.length * 168)
  if (left + estWidth > maxRight) left = Math.max(12, maxRight - estWidth)
  const spaceBelow = window.innerHeight - rect.bottom - 12
  const flipUp = spaceBelow < 220 && rect.top > 240
  panelStyle.value = {
    top: flipUp ? `${Math.max(12, rect.top - 226)}px` : `${top}px`,
    left: `${left}px`,
  }
}

function openPanel() {
  if (props.disabled) return
  open.value = !open.value
  if (open.value) {
    activePath.value = [...(props.modelValue || [])]
    nextTick(updatePosition)
  }
}

function pickNode(colIdx, node) {
  if (node.disabled) return
  const nextPath = [...activePath.value.slice(0, colIdx), node.value]
  activePath.value = nextPath
  if (!Array.isArray(node.children) || !node.children.length) {
    emit('update:modelValue', nextPath)
    emit('change', nextPath, resolvePathNodes(nextPath))
    open.value = false
  } else {
    nextTick(updatePosition)
  }
}

function clearValue() {
  activePath.value = []
  emit('update:modelValue', [])
  emit('change', [], [])
}

function onDocClick(e) {
  if (!open.value) return
  if (triggerRef.value?.contains(e.target) || panelRef.value?.contains(e.target)) return
  open.value = false
}

function onKeydown(e) {
  if (e.key === 'Escape' && open.value) open.value = false
}

onMounted(() => {
  mounted.value = true
  document.addEventListener('mousedown', onDocClick)
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', updatePosition)
  window.addEventListener('scroll', updatePosition, true)
})

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onDocClick)
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', updatePosition)
  window.removeEventListener('scroll', updatePosition, true)
})
</script>

<template>
  <div class="y-cascader" :class="[`is-${size}`, { 'is-disabled': disabled, 'is-open': open, 'is-error': Boolean(error) }]">
    <label v-if="label" :for="controlId" class="y-cascader__label">{{ label }}</label>
    <button
      :id="controlId"
      ref="triggerRef"
      type="button"
      class="y-cascader__trigger"
      :disabled="disabled"
      :aria-expanded="open"
      @click="openPanel"
    >
      <span class="y-cascader__text" :class="{ 'is-placeholder': !displayText }">
        {{ displayText || placeholder }}
      </span>
      <span class="y-cascader__suffix">
        <span
          v-if="clearable && displayText && !disabled"
          class="y-cascader__clear"
          role="button"
          aria-label="Clear"
          @click.stop="clearValue"
        >
          ×
        </span>
        <span class="y-cascader__caret" aria-hidden="true">▾</span>
      </span>
    </button>
    <p v-if="error" class="y-cascader__msg is-error">{{ error }}</p>
    <p v-else-if="hint" class="y-cascader__msg">{{ hint }}</p>

    <Teleport v-if="mounted" to="body">
      <Transition name="y-pop">
        <div v-if="open" ref="panelRef" class="y-cascader__panel" :style="panelStyle">
          <ul v-for="(col, colIdx) in columns" :key="colIdx" class="y-cascader__menu">
            <li v-for="node in col" :key="String(node.value)">
              <button
                type="button"
                class="y-cascader__opt"
                :class="{
                  'is-active': activePath[colIdx] === node.value,
                  'is-disabled': node.disabled,
                }"
                :disabled="node.disabled"
                @click="pickNode(colIdx, node)"
              >
                <span class="y-cascader__opt-label">{{ node.label }}</span>
                <span v-if="node.children && node.children.length" class="y-cascader__arrow" aria-hidden="true">›</span>
              </button>
            </li>
          </ul>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.y-cascader {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  min-width: 0;
}

.y-cascader__label {
  color: var(--text);
  font-size: 13px;
  font-weight: 600;
}

.y-cascader__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  height: 44px;
  padding: 0 12px;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 12px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 13.5px;
  text-align: left;
  transition: border-color 140ms var(--ease-out);
}

.y-cascader.is-sm .y-cascader__trigger {
  height: 36px;
  border-radius: 10px;
  font-size: 12.5px;
}

.y-cascader__trigger:hover:not(:disabled),
.y-cascader.is-open .y-cascader__trigger {
  border-color: var(--accent);
}

.y-cascader.is-error .y-cascader__trigger {
  border-color: var(--red);
}

.y-cascader__trigger:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.y-cascader__text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.y-cascader__text.is-placeholder {
  color: var(--text-3);
}

.y-cascader__suffix {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  color: var(--text-3);
}

.y-cascader__clear {
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: var(--surface-2);
  font-size: 13px;
  line-height: 1;
}

.y-cascader__clear:hover {
  color: var(--text);
}

.y-cascader__caret {
  font-size: 11px;
  transition: transform 140ms var(--ease-out);
}

.y-cascader.is-open .y-cascader__caret {
  transform: rotate(180deg);
}

.y-cascader__msg {
  margin: 0;
  color: var(--text-3);
  font-size: 12px;
}

.y-cascader__msg.is-error {
  color: var(--red);
}

.y-cascader__panel {
  position: fixed;
  z-index: 140;
  display: flex;
  max-width: calc(100vw - 24px);
  overflow-x: auto;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 12px;
  box-shadow: var(--shadow-lg);
}

.y-cascader__menu {
  list-style: none;
  margin: 0;
  padding: 6px;
  min-width: 152px;
  max-height: 224px;
  overflow-y: auto;
}

.y-cascader__menu + .y-cascader__menu {
  border-left: 1px solid var(--border);
}

.y-cascader__opt {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  padding: 7px 10px;
  color: var(--text-2);
  background: transparent;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 13px;
  text-align: left;
  white-space: nowrap;
}

.y-cascader__opt:hover:not(:disabled) {
  color: var(--text);
  background: var(--surface-2);
}

.y-cascader__opt.is-active {
  color: var(--accent);
  background: var(--accent-soft);
  font-weight: 650;
}

.y-cascader__opt.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.y-cascader__arrow {
  color: var(--text-3);
  font-size: 15px;
  line-height: 1;
}
</style>

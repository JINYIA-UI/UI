<script>
let selectSequence = 0
</script>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'

defineOptions({ name: 'YSelect' })

const uid = useId()
const mounted = ref(false)
const labelId = `${uid}-label`
const listboxId = `${uid}-listbox`
const hintId = `${uid}-hint`
const errorId = `${uid}-error`

const props = defineProps({
  modelValue: { type: [String, Number], default: '' },
  options: { type: Array, default: () => [] },
  label: { type: String, default: '' },
  placeholder: { type: String, default: '请选择' },
  hint: { type: String, default: '' },
  error: { type: String, default: '' },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md'].includes(value),
  },
  disabled: Boolean,
  required: Boolean,
})

const emit = defineEmits(['update:modelValue', 'change'])

const rootRef = ref(null)
const triggerRef = ref(null)
const menuRef = ref(null)
const optionRefs = ref([])
const open = ref(false)
const highlightedIndex = ref(-1)
const menuStyle = ref({})

const normalizedOptions = computed(() =>
  props.options.map((item) =>
    typeof item === 'object' && item !== null
      ? item
      : { value: item, label: String(item) },
  ),
)

const selectedIndex = computed(() =>
  normalizedOptions.value.findIndex((item) => item.value === props.modelValue),
)

const selectedOption = computed(() =>
  selectedIndex.value >= 0 ? normalizedOptions.value[selectedIndex.value] : null,
)

const describedBy = computed(() => {
  if (props.error) return errorId
  if (props.hint) return hintId
  return undefined
})

function optionId(index) {
  return `${uid}-opt-${index}`
}

function setOptionRef(element, index) {
  if (element) optionRefs.value[index] = element
}

function findEnabledIndex(start, step) {
  const list = normalizedOptions.value
  if (!list.length) return -1
  let idx = start
  for (let i = 0; i < list.length; i += 1) {
    idx = (idx + step + list.length) % list.length
    if (!list[idx].disabled) return idx
  }
  return -1
}

function scrollHighlightedIntoView() {
  nextTick(() => {
    const el = optionRefs.value[highlightedIndex.value]
    el?.scrollIntoView?.({ block: 'nearest' })
  })
}

function updateMenuPosition() {
  if (typeof window === 'undefined') return
  const rect = triggerRef.value?.getBoundingClientRect()
  if (!rect) return

  const gap = 6
  const margin = 8
  const maxMenuH = 240
  const spaceBelow = window.innerHeight - rect.bottom - gap - margin
  const spaceAbove = rect.top - gap - margin
  const measuredH = Math.min(menuRef.value?.scrollHeight || maxMenuH, maxMenuH)
  const openUp = spaceBelow < measuredH && spaceAbove > spaceBelow
  const maxHeight = Math.max(120, Math.min(maxMenuH, openUp ? spaceAbove : spaceBelow))
  const left = Math.max(margin, Math.min(rect.left, window.innerWidth - rect.width - margin))

  menuStyle.value = {
    top: openUp ? 'auto' : `${rect.bottom + gap}px`,
    bottom: openUp ? `${window.innerHeight - rect.top + gap}px` : 'auto',
    left: `${left}px`,
    width: `${rect.width}px`,
    maxHeight: `${maxHeight}px`,
  }
}

function onViewportChange(event) {
  if (!open.value) return
  if (event?.type === 'scroll' && menuRef.value?.contains(event.target)) return
  updateMenuPosition()
}

function bindPositionListeners() {
  if (typeof window === 'undefined') return
  window.addEventListener('resize', onViewportChange)
  window.addEventListener('scroll', onViewportChange, true)
}

function unbindPositionListeners() {
  if (typeof window === 'undefined') return
  window.removeEventListener('resize', onViewportChange)
  window.removeEventListener('scroll', onViewportChange, true)
}

function openMenu() {
  if (props.disabled || open.value) return
  open.value = true
  updateMenuPosition()
  bindPositionListeners()
  if (selectedIndex.value >= 0 && !normalizedOptions.value[selectedIndex.value]?.disabled) {
    highlightedIndex.value = selectedIndex.value
  } else {
    highlightedIndex.value = findEnabledIndex(-1, 1)
  }
  nextTick(() => {
    updateMenuPosition()
    scrollHighlightedIntoView()
  })
}

function closeMenu(restoreFocus = false) {
  if (!open.value) return
  open.value = false
  highlightedIndex.value = -1
  unbindPositionListeners()
  if (restoreFocus) {
    nextTick(() => triggerRef.value?.focus())
  }
}

function toggleMenu() {
  if (open.value) closeMenu(true)
  else openMenu()
}

function selectOption(option) {
  if (!option || option.disabled) return
  if (option.value !== props.modelValue) {
    emit('update:modelValue', option.value)
    emit('change', option.value)
  }
  closeMenu(true)
}

function onTriggerKeydown(event) {
  if (props.disabled) return

  if (!open.value) {
    if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(event.key)) {
      event.preventDefault()
      openMenu()
    }
    return
  }

  if (event.key === 'Escape') {
    event.preventDefault()
    event.stopPropagation()
    closeMenu(true)
    return
  }

  if (event.key === 'Tab') {
    closeMenu(false)
    return
  }

  if (event.key === 'ArrowDown') {
    event.preventDefault()
    highlightedIndex.value = findEnabledIndex(highlightedIndex.value, 1)
    scrollHighlightedIntoView()
    return
  }

  if (event.key === 'ArrowUp') {
    event.preventDefault()
    const base = highlightedIndex.value === -1 ? normalizedOptions.value.length : highlightedIndex.value
    highlightedIndex.value = findEnabledIndex(base, -1)
    scrollHighlightedIntoView()
    return
  }

  if (event.key === 'Home') {
    event.preventDefault()
    highlightedIndex.value = findEnabledIndex(-1, 1)
    scrollHighlightedIntoView()
    return
  }

  if (event.key === 'End') {
    event.preventDefault()
    highlightedIndex.value = findEnabledIndex(normalizedOptions.value.length, -1)
    scrollHighlightedIntoView()
    return
  }

  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    const opt = normalizedOptions.value[highlightedIndex.value]
    if (opt) selectOption(opt)
  }
}

function onDocumentPointerDown(event) {
  if (!open.value || !rootRef.value) return
  if (rootRef.value.contains(event.target)) return
  if (menuRef.value?.contains(event.target)) return
  closeMenu(false)
}

watch(
  () => props.disabled,
  (disabled) => {
    if (disabled) closeMenu(false)
  },
)

onMounted(() => {
  mounted.value = true
  document.addEventListener('pointerdown', onDocumentPointerDown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onDocumentPointerDown)
  unbindPositionListeners()
})
</script>

<template>
  <div
    ref="rootRef"
    class="y-select"
    :class="[
      `y-select--${size}`,
      { 'is-open': open, 'is-invalid': !!error, 'is-disabled': disabled },
    ]"
  >
    <label v-if="label" :id="labelId" class="y-select__label" @click="triggerRef?.focus()">
      <span>{{ label }}</span>
      <span v-if="required" class="y-select__required" aria-hidden="true">*</span>
    </label>

    <div class="y-select__wrap">
      <button
        ref="triggerRef"
        type="button"
        class="y-select__trigger"
        role="combobox"
        aria-haspopup="listbox"
        :aria-expanded="open"
        :aria-controls="open ? listboxId : undefined"
        :aria-labelledby="label ? labelId : undefined"
        :aria-activedescendant="open && highlightedIndex >= 0 ? optionId(highlightedIndex) : undefined"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="describedBy"
        :disabled="disabled"
        @click="toggleMenu"
        @keydown="onTriggerKeydown"
      >
        <span class="y-select__value" :class="{ 'is-placeholder': !selectedOption }">
          {{ selectedOption ? selectedOption.label : placeholder }}
        </span>
        <span class="y-select__caret" aria-hidden="true"></span>
      </button>

      <Teleport v-if="mounted" to="body">
        <Transition name="y-menu">
          <div
            v-if="open"
            :id="listboxId"
            ref="menuRef"
            class="y-select__menu"
            :class="`y-select__menu--${size}`"
            :style="menuStyle"
            role="listbox"
            :aria-labelledby="label ? labelId : undefined"
          >
            <div
              v-for="(option, index) in normalizedOptions"
              :id="optionId(index)"
              :key="option.value"
              :ref="(el) => setOptionRef(el, index)"
              role="option"
              class="y-select__option"
              :class="{
                'is-selected': option.value === modelValue,
                'is-highlighted': index === highlightedIndex,
                'is-disabled': option.disabled,
              }"
              :aria-selected="option.value === modelValue"
              :aria-disabled="option.disabled ? 'true' : undefined"
              @mouseenter="!option.disabled && (highlightedIndex = index)"
              @click="selectOption(option)"
            >
              <span class="y-select__option-main">
                <span class="y-select__option-label">{{ option.label }}</span>
                <span v-if="option.note" class="y-select__option-note">{{ option.note }}</span>
              </span>
              <span v-if="option.value === modelValue" class="y-select__check" aria-hidden="true"></span>
            </div>

            <p v-if="!normalizedOptions.length" class="y-select__empty">暂无可选项</p>
          </div>
        </Transition>
      </Teleport>
    </div>

    <p v-if="error" :id="errorId" class="y-select__note y-select__note--error" role="alert">
      {{ error }}
    </p>
    <p v-else-if="hint" :id="hintId" class="y-select__note">{{ hint }}</p>
  </div>
</template>

<style scoped>
.y-select {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.y-select__label {
  display: flex;
  align-items: baseline;
  gap: 4px;
  width: fit-content;
  margin-bottom: 7px;
  padding-left: 2px;
  color: var(--text-2);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
  cursor: pointer;
}

.y-select__required {
  color: var(--red);
  font-size: 12.5px;
}

.y-select__wrap {
  position: relative;
  min-width: 0;
}

.y-select__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  height: 46px;
  padding: 0 14px 0 15px;
  color: var(--text);
  background: var(--surface-2);
  border: 0;
  border-radius: var(--radius-md);
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 13.5px;
  line-height: 1.5;
  text-align: left;
  transition: background-color var(--dur-1) var(--ease-out), box-shadow var(--dur-1) var(--ease-out);
}

.y-select--sm .y-select__trigger {
  height: 38px;
  padding: 0 12px;
  font-size: 12.5px;
}

.y-select__trigger:hover:not(:disabled) {
  background: var(--surface-3);
}

.y-select.is-open .y-select__trigger,
.y-select__trigger:focus-visible {
  background: var(--surface);
  box-shadow: 0 0 0 2px var(--accent-ring);
  outline: none;
}

.y-select.is-invalid .y-select__trigger {
  background: var(--red-soft);
  box-shadow: 0 0 0 2px var(--red);
}

.y-select.is-invalid.is-open .y-select__trigger,
.y-select.is-invalid .y-select__trigger:focus-visible {
  background: var(--surface);
  box-shadow: 0 0 0 2px var(--red);
}

.y-select__value {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.y-select__value.is-placeholder {
  color: var(--text-3);
}

.y-select__caret {
  flex: none;
  width: 7px;
  height: 7px;
  margin-right: 2px;
  border-right: 1.75px solid var(--text-3);
  border-bottom: 1.75px solid var(--text-3);
  transform: translateY(-2px) rotate(45deg);
  transition: transform 180ms var(--ease-out), border-color 180ms var(--ease-out);
}

.y-select.is-open .y-select__caret {
  border-color: var(--accent);
  transform: translateY(2px) rotate(-135deg);
}

.y-select__menu {
  position: fixed;
  z-index: 320;
  max-height: 240px;
  padding: 6px;
  overflow-y: auto;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
}

.y-select__option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 36px;
  padding: 7px 10px;
  color: var(--text-2);
  border-radius: 10px;
  cursor: pointer;
  font-size: 13px;
  line-height: 1.4;
  transition: background-color 120ms var(--ease-out), color 120ms var(--ease-out);
}

.y-select__menu--sm .y-select__option {
  min-height: 32px;
  padding: 6px 9px;
  font-size: 12px;
}

.y-select__option.is-highlighted {
  color: var(--text);
  background: var(--surface-2);
}

.y-select__option.is-selected {
  color: var(--accent);
  background: var(--accent-soft);
  font-weight: 650;
}

.y-select__option.is-disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.y-select__option-main {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 1px;
}

.y-select__option-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.y-select__option-note {
  color: var(--text-3);
  font-size: 11px;
  font-weight: 400;
}

.y-select__check {
  flex: none;
  width: 6px;
  height: 10px;
  border-right: 2px solid var(--accent);
  border-bottom: 2px solid var(--accent);
  transform: translateY(-1px) rotate(42deg);
}

.y-select__empty {
  padding: 12px 10px;
  color: var(--text-3);
  font-size: 12px;
  text-align: center;
}

.y-select.is-disabled {
  opacity: 0.5;
}

.y-select__trigger:disabled {
  cursor: not-allowed;
}

.y-select__note {
  max-width: 62ch;
  margin-top: 7px;
  padding-left: 3px;
  color: var(--text-3);
  font-size: 11px;
  line-height: 1.6;
}

.y-select__note--error {
  color: var(--red);
  font-weight: 600;
}

.y-menu-enter-active,
.y-menu-leave-active {
  transition: opacity 150ms var(--ease-out), transform 150ms var(--ease-out);
}

.y-menu-enter-from,
.y-menu-leave-to {
  opacity: 0;
  transform: translateY(-4px) scale(0.98);
}
</style>

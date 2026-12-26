<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

const mounted = ref(false)
defineOptions({ name: 'YDropdown' })

const props = defineProps({
  items: { type: Array, default: () => [] },
  placement: {
    type: String,
    default: 'bottom-start',
    validator: (value) => ['bottom-start', 'bottom-end', 'top-start', 'top-end'].includes(value),
  },
  disabled: Boolean,
})

const emit = defineEmits(['select'])

const triggerWrapRef = ref(null)
const menuRef = ref(null)
const open = ref(false)
const highlightedIndex = ref(-1)
const menuStyle = ref({})

function findNextEnabled(start, step) {
  const list = props.items
  if (!list.length) return -1
  let idx = start
  for (let i = 0; i < list.length; i += 1) {
    idx = (idx + step + list.length) % list.length
    if (!list[idx].disabled && !list[idx].divider) return idx
  }
  return -1
}

function updatePosition() {
  if (typeof window === 'undefined') return
  const rect = triggerWrapRef.value?.getBoundingClientRect()
  if (!rect) return

  const gap = 6
  const margin = 8
  const menuW = Math.max(menuRef.value?.offsetWidth || 180, 168)
  const menuH = menuRef.value?.offsetHeight || 160
  const isTop = props.placement.startsWith('top')
  const isEnd = props.placement.endsWith('end')

  let openUp = isTop
  const spaceBelow = window.innerHeight - rect.bottom - gap - margin
  const spaceAbove = rect.top - gap - margin
  if (!isTop && spaceBelow < menuH && spaceAbove > spaceBelow) openUp = true
  if (isTop && spaceAbove < menuH && spaceBelow > spaceAbove) openUp = false

  let left = isEnd ? rect.right - menuW : rect.left
  left = Math.max(margin, Math.min(left, window.innerWidth - menuW - margin))

  menuStyle.value = {
    top: openUp ? 'auto' : `${rect.bottom + gap}px`,
    bottom: openUp ? `${window.innerHeight - rect.top + gap}px` : 'auto',
    left: `${left}px`,
    minWidth: '168px',
  }
}

function onViewportChange() {
  if (!open.value) return
  updatePosition()
}

function openMenu() {
  if (props.disabled || open.value) return
  open.value = true
  highlightedIndex.value = findNextEnabled(-1, 1)
  updatePosition()
  window.addEventListener('resize', onViewportChange)
  window.addEventListener('scroll', onViewportChange, true)
  nextTick(updatePosition)
}

function closeMenu() {
  if (!open.value) return
  open.value = false
  highlightedIndex.value = -1
  window.removeEventListener('resize', onViewportChange)
  window.removeEventListener('scroll', onViewportChange, true)
}

function toggle() {
  if (open.value) closeMenu()
  else openMenu()
}

function choose(item) {
  if (!item || item.disabled || item.divider) return
  emit('select', item)
  closeMenu()
}

function onKeydown(event) {
  if (!open.value) return
  if (event.key === 'Escape') {
    event.stopPropagation()
    closeMenu()
  } else if (event.key === 'ArrowDown') {
    event.preventDefault()
    highlightedIndex.value = findNextEnabled(highlightedIndex.value, 1)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    const base = highlightedIndex.value === -1 ? props.items.length : highlightedIndex.value
    highlightedIndex.value = findNextEnabled(base, -1)
  } else if (event.key === 'Enter' || event.key === ' ') {
    const item = props.items[highlightedIndex.value]
    if (item && !item.disabled && !item.divider) {
      event.preventDefault()
      choose(item)
    }
  }
}

function onPointerDown(event) {
  if (!open.value) return
  if (triggerWrapRef.value?.contains(event.target)) return
  if (menuRef.value?.contains(event.target)) return
  closeMenu()
}

onMounted(() => {
  mounted.value = true
  document.addEventListener('pointerdown', onPointerDown)
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onViewportChange)
  window.removeEventListener('scroll', onViewportChange, true)
})
</script>

<template>
  <span ref="triggerWrapRef" class="y-dropdown-trigger" @click="toggle">
    <slot />
  </span>

  <Teleport v-if="mounted" to="body">
    <Transition name="y-menu">
      <div
        v-if="open"
        ref="menuRef"
        class="y-dropdown"
        :style="menuStyle"
        role="menu"
      >
        <template v-for="(item, idx) in items" :key="item.key ?? `item-${idx}`">
          <div v-if="item.divider" class="y-dropdown__divider" role="separator"></div>
          <button
            v-else
            type="button"
            class="y-dropdown__item"
            :class="{
              'is-danger': item.danger,
              'is-highlighted': idx === highlightedIndex,
              'is-disabled': item.disabled,
            }"
            role="menuitem"
            :disabled="item.disabled"
            @mouseenter="!item.disabled && (highlightedIndex = idx)"
            @click="choose(item)"
          >
            <span class="y-dropdown__label">{{ item.label }}</span>
            <span v-if="item.note" class="y-dropdown__note">{{ item.note }}</span>
          </button>
        </template>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.y-dropdown-trigger {
  display: inline-flex;
  align-items: center;
}

.y-dropdown {
  position: fixed;
  z-index: 320;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
}

.y-dropdown__divider {
  height: 1px;
  margin: 4px 6px;
  background: var(--border);
}

.y-dropdown__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  min-height: 34px;
  padding: 6px 10px;
  color: var(--text-2);
  background: transparent;
  border: 0;
  border-radius: 9px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 13px;
  font-weight: 550;
  text-align: left;
  transition: background-color 120ms var(--ease-out), color 120ms var(--ease-out);
}

.y-dropdown__item.is-highlighted:not(:disabled) {
  color: var(--text);
  background: var(--surface-2);
}

.y-dropdown__item.is-danger {
  color: var(--red);
}

.y-dropdown__item.is-danger.is-highlighted:not(:disabled) {
  color: var(--red);
  background: var(--red-soft);
}

.y-dropdown__item.is-disabled,
.y-dropdown__item:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

.y-dropdown__note {
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 11px;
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

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

defineOptions({ name: 'YContextMenu' })

const props = defineProps({
  items: { type: Array, default: () => [] },
  disabled: Boolean,
})

const emit = defineEmits(['select'])

const mounted = ref(false)
const open = ref(false)
const menuRef = ref(null)
const menuStyle = ref({})

function onContextMenu(e) {
  if (props.disabled || !props.items.length) return
  e.preventDefault()
  const menuW = 196
  const margin = 8
  const estH = props.items.length * 36 + 12
  const left = Math.max(margin, Math.min(e.clientX, window.innerWidth - menuW - margin))
  const top = Math.max(margin, Math.min(e.clientY, window.innerHeight - estH - margin))
  menuStyle.value = {
    position: 'fixed',
    left: `${left}px`,
    top: `${top}px`,
    minWidth: `${menuW}px`,
    zIndex: 130,
  }
  open.value = true
}

function choose(item) {
  if (item.disabled || item.divider) return
  open.value = false
  emit('select', item)
}

function onPointerDown(e) {
  if (!open.value) return
  if (menuRef.value?.contains(e.target)) return
  open.value = false
}

function onKeydown(e) {
  if (e.key === 'Escape' && open.value) open.value = false
}

function onScroll() {
  if (open.value) open.value = false
}

onMounted(() => {
  mounted.value = true
  document.addEventListener('pointerdown', onPointerDown)
  document.addEventListener('keydown', onKeydown)
  window.addEventListener('scroll', onScroll, true)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('keydown', onKeydown)
  window.removeEventListener('scroll', onScroll, true)
})
</script>

<template>
  <div class="y-ctx-target" @contextmenu="onContextMenu">
    <slot />

    <Teleport v-if="mounted" to="body">
      <Transition name="y-ctx-pop">
        <div v-if="open" ref="menuRef" class="y-ctx-menu" :style="menuStyle" role="menu">
          <template v-for="(item, idx) in items" :key="item.key ?? idx">
            <div v-if="item.divider" class="y-ctx-divider" role="separator"></div>
            <button
              v-else
              type="button"
              role="menuitem"
              class="y-ctx-item"
              :class="{ 'is-danger': item.danger, 'is-disabled': item.disabled }"
              :disabled="item.disabled"
              @click="choose(item)"
            >
              <span>{{ item.label }}</span>
              <small v-if="item.note">{{ item.note }}</small>
            </button>
          </template>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.y-ctx-target {
  display: block;
}

.y-ctx-menu {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 5px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 12px;
  box-shadow: var(--shadow-lg);
}

.y-ctx-divider {
  height: 1px;
  margin: 4px 6px;
  background: var(--border);
}

.y-ctx-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding: 7px 10px;
  color: var(--text-2);
  background: transparent;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 13px;
  font-weight: 550;
  text-align: left;
  transition: background-color 110ms var(--ease-out), color 110ms var(--ease-out);
}

.y-ctx-item:hover:not(:disabled) {
  color: var(--accent);
  background: var(--accent-soft);
}

.y-ctx-item.is-danger {
  color: var(--red);
}

.y-ctx-item.is-danger:hover:not(:disabled) {
  color: var(--red);
  background: var(--red-soft);
}

.y-ctx-item.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.y-ctx-item small {
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 11px;
}

.y-ctx-pop-enter-active,
.y-ctx-pop-leave-active {
  transition: opacity 120ms var(--ease-out), transform 120ms var(--ease-out);
}

.y-ctx-pop-enter-from,
.y-ctx-pop-leave-to {
  opacity: 0;
  transform: scale(0.97);
}
</style>

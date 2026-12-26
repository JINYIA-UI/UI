<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

defineOptions({ name: 'YCommandPalette' })

const props = defineProps({
  modelValue: Boolean,
  groups: { type: Array, default: () => [] },
  placeholder: { type: String, default: '输入命令或关键词...' },
  emptyText: { type: String, default: '没有匹配项' },
  shortcut: { type: Boolean, default: true },
})

const emit = defineEmits(['update:modelValue', 'select'])

const mounted = ref(false)
const query = ref('')
const activeIndex = ref(0)
const inputRef = ref(null)

const filteredGroups = computed(() => {
  const q = query.value.trim().toLowerCase()
  const out = []
  for (const group of props.groups || []) {
    const items = (group.items || []).filter((item) => {
      if (!q) return true
      return (
        String(item.label || '').toLowerCase().includes(q)
        || String(item.note || '').toLowerCase().includes(q)
      )
    })
    if (items.length) out.push({ title: group.title || '', items })
  }
  return out
})

const flatItems = computed(() =>
  filteredGroups.value.flatMap((g) => g.items),
)

watch(
  () => props.modelValue,
  (isOpen) => {
    if (isOpen) {
      query.value = ''
      activeIndex.value = 0
      nextTick(() => inputRef.value?.focus?.())
    }
  },
)

watch(query, () => {
  activeIndex.value = 0
})

function close() {
  emit('update:modelValue', false)
}

function choose(item) {
  if (!item || item.disabled) return
  emit('select', item)
  close()
}

function onInputKeydown(e) {
  const total = flatItems.value.length
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (total) activeIndex.value = (activeIndex.value + 1) % total
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (total) activeIndex.value = (activeIndex.value - 1 + total) % total
  } else if (e.key === 'Enter') {
    e.preventDefault()
    choose(flatItems.value[activeIndex.value])
  } else if (e.key === 'Escape') {
    e.preventDefault()
    close()
  }
}

function onGlobalKeydown(e) {
  if (props.shortcut && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    emit('update:modelValue', !props.modelValue)
  } else if (e.key === 'Escape' && props.modelValue) {
    close()
  }
}

function getFlatIndex(gIdx, iIdx) {
  let offset = 0
  for (let i = 0; i < gIdx; i++) {
    offset += filteredGroups.value[i].items.length
  }
  return offset + iIdx
}

onMounted(() => {
  mounted.value = true
  window.addEventListener('keydown', onGlobalKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onGlobalKeydown)
})
</script>

<template>
  <Teleport v-if="mounted" to="body">
    <Transition name="y-cmd">
      <div v-if="modelValue" class="y-cmd__backdrop" @click.self="close">
        <div class="y-cmd__panel" role="dialog" aria-modal="true" aria-label="命令面板">
          <div class="y-cmd__search">
            <input
              ref="inputRef"
              v-model="query"
              type="text"
              class="y-cmd__input"
              :placeholder="placeholder"
              @keydown="onInputKeydown"
            />
            <button type="button" class="y-cmd__esc" @click="close">Esc</button>
          </div>

          <div class="y-cmd__body" role="listbox">
            <div v-for="(group, gIdx) in filteredGroups" :key="group.title || gIdx" class="y-cmd__group">
              <p v-if="group.title" class="y-cmd__group-title">{{ group.title }}</p>
              <button
                v-for="(item, iIdx) in group.items"
                :key="item.id ?? item.label"
                type="button"
                role="option"
                class="y-cmd__item"
                :class="{
                  'is-active': getFlatIndex(gIdx, iIdx) === activeIndex,
                  'is-disabled': item.disabled,
                }"
                :disabled="item.disabled"
                @mouseenter="activeIndex = getFlatIndex(gIdx, iIdx)"
                @click="choose(item)"
              >
                <span class="y-cmd__item-main">
                  <strong>{{ item.label }}</strong>
                  <small v-if="item.note">{{ item.note }}</small>
                </span>
                <kbd v-if="item.shortcut" class="y-cmd__kbd">{{ item.shortcut }}</kbd>
              </button>
            </div>

            <p v-if="!flatItems.length" class="y-cmd__empty">{{ emptyText }}</p>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.y-cmd__backdrop {
  position: fixed;
  inset: 0;
  z-index: 120;
  display: grid;
  align-items: start;
  justify-items: center;
  padding: 12vh 16px 16px;
  background: rgba(15, 23, 42, 0.42);
}

.y-cmd__panel {
  width: min(560px, 100%);
  overflow: hidden;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}

.y-cmd__search {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-bottom: 1px solid var(--border);
}

.y-cmd__input {
  flex: 1 1 auto;
  min-width: 0;
  padding: 4px 0;
  color: var(--text);
  background: transparent;
  border: 0;
  outline: none;
  font-family: var(--font-ui);
  font-size: 14.5px;
}

.y-cmd__input::placeholder {
  color: var(--text-3);
}

.y-cmd__esc {
  padding: 3px 8px;
  color: var(--text-3);
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 7px;
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 11px;
}

.y-cmd__body {
  max-height: 360px;
  overflow-y: auto;
  padding: 8px;
}

.y-cmd__group + .y-cmd__group {
  margin-top: 8px;
}

.y-cmd__group-title {
  margin: 0 0 4px;
  padding: 4px 10px;
  color: var(--text-3);
  font-size: 11px;
  font-weight: 700;
}

.y-cmd__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding: 9px 10px;
  color: var(--text-2);
  background: transparent;
  border: 0;
  border-radius: 10px;
  cursor: pointer;
  font-family: var(--font-ui);
  text-align: left;
  transition: background-color 110ms var(--ease-out), color 110ms var(--ease-out);
}

.y-cmd__item.is-active {
  color: var(--accent);
  background: var(--accent-soft);
}

.y-cmd__item.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.y-cmd__item-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.y-cmd__item-main strong {
  font-size: 13.5px;
  font-weight: 600;
}

.y-cmd__item-main small {
  color: var(--text-3);
  font-size: 12px;
}

.y-cmd__kbd {
  flex: none;
  padding: 2px 7px;
  color: var(--text-3);
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 11px;
}

.y-cmd__empty {
  margin: 0;
  padding: 28px 16px;
  color: var(--text-3);
  font-size: 13px;
  text-align: center;
}

.y-cmd-enter-active,
.y-cmd-leave-active {
  transition: opacity 140ms var(--ease-out);
}

.y-cmd-enter-from,
.y-cmd-leave-to {
  opacity: 0;
}
</style>

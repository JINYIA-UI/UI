<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

defineOptions({ name: 'YLocaleSwitch' })

const props = defineProps({
  modelValue: { type: String, default: 'en' },
  locales: {
    type: Array,
    default: () => [
      { value: 'en', label: 'English', short: 'EN' },
      { value: 'zh', label: '简体中文', short: '中文' },
    ],
  },
  size: {
    type: String,
    default: 'sm',
    validator: (v) => ['sm', 'md'].includes(v),
  },
  label: { type: String, default: 'Switch language' },
})

const emit = defineEmits(['update:modelValue', 'change'])

const mounted = ref(false)
const open = ref(false)
const triggerRef = ref(null)
const menuRef = ref(null)
const menuStyle = ref({})

const currentOption = computed(() =>
  props.locales.find((item) => item.value === props.modelValue) || props.locales[0] || { value: props.modelValue, label: props.modelValue, short: props.modelValue },
)

function updatePosition() {
  if (typeof window === 'undefined' || !triggerRef.value) return
  const rect = triggerRef.value.getBoundingClientRect()
  const menuW = Math.max(132, rect.width)
  const gap = 6
  const margin = 8
  const spaceBelow = window.innerHeight - rect.bottom - gap - margin
  const openUp = spaceBelow < 140 && rect.top > 140
  const left = Math.max(margin, Math.min(rect.right - menuW, window.innerWidth - menuW - margin))

  menuStyle.value = {
    position: 'fixed',
    left: `${left}px`,
    minWidth: `${menuW}px`,
    top: openUp ? 'auto' : `${rect.bottom + gap}px`,
    bottom: openUp ? `${window.innerHeight - rect.top + gap}px` : 'auto',
    zIndex: 100,
  }
}

function toggle() {
  open.value = !open.value
  if (open.value) nextTick(updatePosition)
}

function selectLocale(item) {
  open.value = false
  if (item.value === props.modelValue) return
  emit('update:modelValue', item.value)
  emit('change', item.value)
}

function onPointerDown(e) {
  if (!open.value) return
  if (triggerRef.value?.contains(e.target) || menuRef.value?.contains(e.target)) return
  open.value = false
}

function onKeydown(e) {
  if (e.key === 'Escape' && open.value) {
    open.value = false
    triggerRef.value?.focus?.()
  }
}

function onViewportChange() {
  if (open.value) updatePosition()
}

onMounted(() => {
  mounted.value = true
  document.addEventListener('pointerdown', onPointerDown)
  document.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onViewportChange)
  window.addEventListener('scroll', onViewportChange, true)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  document.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onViewportChange)
  window.removeEventListener('scroll', onViewportChange, true)
})
</script>

<template>
  <div class="y-locale" :class="`y-locale--${size}`">
    <button
      ref="triggerRef"
      type="button"
      class="y-locale__btn"
      :class="{ 'is-open': open }"
      :aria-expanded="open"
      aria-haspopup="listbox"
      :aria-label="label"
      @click="toggle"
    >
      <span class="y-locale__text">{{ currentOption.short || currentOption.label }}</span>
      <span class="y-locale__caret" aria-hidden="true"></span>
    </button>

    <Teleport v-if="mounted" to="body">
      <Transition name="y-locale-pop">
        <div
          v-if="open"
          ref="menuRef"
          class="y-locale__menu"
          :style="menuStyle"
          role="listbox"
          :aria-label="label"
        >
          <button
            v-for="item in locales"
            :key="item.value"
            type="button"
            role="option"
            class="y-locale__option"
            :class="{ 'is-active': item.value === modelValue }"
            :aria-selected="item.value === modelValue"
            @click="selectLocale(item)"
          >
            <span>{{ item.label }}</span>
            <span v-if="item.value === modelValue" class="y-locale__check" aria-hidden="true"></span>
          </button>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.y-locale {
  display: inline-flex;
}

.y-locale__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 32px;
  padding: 0 10px 0 11px;
  color: var(--text-2);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 9px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  transition: color 140ms var(--ease-out), border-color 140ms var(--ease-out), background-color 140ms var(--ease-out);
}

.y-locale--md .y-locale__btn {
  height: 38px;
  padding: 0 12px 0 14px;
  font-size: 13px;
  border-radius: 10px;
}

.y-locale__btn:hover,
.y-locale__btn.is-open {
  color: var(--accent);
  border-color: var(--accent);
  background: var(--surface-2);
}

.y-locale__caret {
  width: 6px;
  height: 6px;
  border-right: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
  transform: translateY(-1.5px) rotate(45deg);
  opacity: 0.75;
  transition: transform 150ms var(--ease-out);
}

.y-locale__btn.is-open .y-locale__caret {
  transform: translateY(1.5px) rotate(-135deg);
}

.y-locale__menu {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 5px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 12px;
  box-shadow: var(--shadow-lg);
}

.y-locale__option {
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
  font-size: 12.5px;
  font-weight: 550;
  text-align: left;
  transition: background-color 120ms var(--ease-out), color 120ms var(--ease-out);
}

.y-locale__option:hover {
  color: var(--text);
  background: var(--surface-2);
}

.y-locale__option.is-active {
  color: var(--accent);
  background: var(--accent-soft);
  font-weight: 680;
}

.y-locale__check {
  width: 5px;
  height: 9px;
  border-right: 1.8px solid currentColor;
  border-bottom: 1.8px solid currentColor;
  transform: translateY(-1px) rotate(42deg);
}

.y-locale-pop-enter-active,
.y-locale-pop-leave-active {
  transition: opacity 130ms var(--ease-out), transform 130ms var(--ease-out);
}

.y-locale-pop-enter-from,
.y-locale-pop-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>

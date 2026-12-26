<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

defineOptions({ name: 'YBackTop' })

const props = defineProps({
  visibilityHeight: { type: Number, default: 280 },
  right: { type: Number, default: 24 },
  bottom: { type: Number, default: 24 },
  label: { type: String, default: 'Top' },
  contained: Boolean,
})

const emit = defineEmits(['click'])
const visible = ref(props.contained)

function updateVisible() {
  if (props.contained || typeof window === 'undefined') return
  visible.value = window.scrollY >= props.visibilityHeight
}

function scrollTop(e) {
  emit('click', e)
  if (!props.contained && typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

onMounted(() => {
  if (props.contained) return
  updateVisible()
  window.addEventListener('scroll', updateVisible, { passive: true })
})

onBeforeUnmount(() => {
  if (props.contained || typeof window === 'undefined') return
  window.removeEventListener('scroll', updateVisible)
})
</script>

<template>
  <Transition name="y-backtop">
    <button
      v-if="visible"
      type="button"
      class="y-backtop"
      :class="{ 'is-contained': contained }"
      :style="contained ? undefined : { right: `${right}px`, bottom: `${bottom}px` }"
      :aria-label="label"
      @click="scrollTop"
    >
      <span class="y-backtop__arrow" aria-hidden="true">↑</span>
      <span v-if="label" class="y-backtop__label">{{ label }}</span>
    </button>
  </Transition>
</template>

<style scoped>
.y-backtop {
  position: fixed;
  z-index: 60;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 38px;
  padding: 0 13px;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 999px;
  box-shadow: var(--shadow-md);
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 12.5px;
  font-weight: 650;
  transition: color 140ms var(--ease-out), border-color 140ms var(--ease-out), transform 140ms var(--ease-out);
}

.y-backtop.is-contained {
  position: static;
  box-shadow: var(--shadow-sm);
}

.y-backtop:hover {
  color: var(--accent);
  border-color: var(--accent);
  transform: translateY(-2px);
}

.y-backtop__arrow {
  font-size: 13px;
  line-height: 1;
}

.y-backtop-enter-active,
.y-backtop-leave-active {
  transition: opacity 160ms var(--ease-out), transform 160ms var(--ease-out);
}

.y-backtop-enter-from,
.y-backtop-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>

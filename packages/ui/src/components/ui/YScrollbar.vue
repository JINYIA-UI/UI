<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

defineOptions({ name: 'YScrollbar' })

const props = defineProps({
  mode: {
    type: String,
    default: 'container',
    validator: (v) => ['container', 'page'].includes(v),
  },
  height: { type: String, default: '' },
  maxHeight: { type: String, default: '' },
  always: Boolean,
  offsetTop: { type: String, default: 'var(--header-h, 64px)' },
})

const emit = defineEmits(['scroll'])

const wrapRef = ref(null)
const trackRef = ref(null)
const thumbHeight = ref(0)
const thumbTop = ref(0)
const hasOverflow = ref(false)
const hovered = ref(false)
const dragging = ref(false)
const pageProgress = ref(0)

let resizeObserver = null
let dragStartY = 0
let dragStartScrollTop = 0
let pageRaf = 0

const wrapStyle = computed(() => ({
  height: props.height || undefined,
  maxHeight: props.maxHeight || undefined,
}))

const thumbStyle = computed(() => ({
  height: `${thumbHeight.value}px`,
  transform: `translateY(${thumbTop.value}px)`,
}))

function updateContainerThumb() {
  const el = wrapRef.value
  if (!el) return
  const { scrollTop, scrollHeight, clientHeight } = el
  if (scrollHeight <= clientHeight + 1) {
    hasOverflow.value = false
    thumbHeight.value = 0
    thumbTop.value = 0
    return
  }
  hasOverflow.value = true
  const trackH = trackRef.value?.clientHeight || clientHeight
  const nextH = Math.max(28, (clientHeight / scrollHeight) * trackH)
  const maxScroll = scrollHeight - clientHeight
  const maxThumbTop = Math.max(0, trackH - nextH)
  thumbHeight.value = nextH
  thumbTop.value = maxScroll > 0 ? (scrollTop / maxScroll) * maxThumbTop : 0
}

function onContainerScroll(e) {
  updateContainerThumb()
  emit('scroll', e)
}

function onTrackClick(e) {
  const el = wrapRef.value
  const track = trackRef.value
  if (!el || !track || e.target !== track) return
  const rect = track.getBoundingClientRect()
  const clickY = e.clientY - rect.top
  const ratio = Math.max(0, Math.min(1, (clickY - thumbHeight.value / 2) / Math.max(1, rect.height - thumbHeight.value)))
  el.scrollTop = ratio * (el.scrollHeight - el.clientHeight)
}

function onThumbPointerDown(e) {
  if (!wrapRef.value) return
  e.preventDefault()
  e.stopPropagation()
  dragging.value = true
  dragStartY = e.clientY
  dragStartScrollTop = wrapRef.value.scrollTop
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
}

function onPointerMove(e) {
  if (!dragging.value || !wrapRef.value || !trackRef.value) return
  const el = wrapRef.value
  const trackH = trackRef.value.clientHeight
  const maxThumbTop = Math.max(1, trackH - thumbHeight.value)
  const deltaY = e.clientY - dragStartY
  const scrollDelta = (deltaY / maxThumbTop) * (el.scrollHeight - el.clientHeight)
  el.scrollTop = dragStartScrollTop + scrollDelta
}

function onPointerUp() {
  dragging.value = false
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
}

function updatePageProgress() {
  pageRaf = 0
  if (typeof window === 'undefined') return
  const doc = document.documentElement
  const maxScroll = doc.scrollHeight - window.innerHeight
  pageProgress.value = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
}

function onWindowScroll() {
  if (pageRaf) return
  pageRaf = window.requestAnimationFrame(updatePageProgress)
}

onMounted(() => {
  if (props.mode === 'page') {
    updatePageProgress()
    window.addEventListener('scroll', onWindowScroll, { passive: true })
    window.addEventListener('resize', onWindowScroll, { passive: true })
    return
  }

  updateContainerThumb()
  if (typeof ResizeObserver !== 'undefined' && wrapRef.value) {
    resizeObserver = new ResizeObserver(updateContainerThumb)
    resizeObserver.observe(wrapRef.value)
    if (wrapRef.value.firstElementChild) {
      resizeObserver.observe(wrapRef.value.firstElementChild)
    }
  }
})

onBeforeUnmount(() => {
  if (pageRaf) window.cancelAnimationFrame(pageRaf)
  window.removeEventListener('scroll', onWindowScroll)
  window.removeEventListener('resize', onWindowScroll)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  resizeObserver?.disconnect()
})

defineExpose({ update: updateContainerThumb })
</script>

<template>
  <div
    v-if="mode === 'page'"
    class="y-page-progress"
    :style="{ top: offsetTop }"
    aria-hidden="true"
  >
    <div
      class="y-page-progress__bar"
      :style="{ transform: `scaleX(${pageProgress})` }"
    ></div>
  </div>

  <div
    v-else
    class="y-scrollbar"
    :class="{ 'is-visible': always || hovered || dragging, 'is-dragging': dragging }"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
  >
    <div
      ref="wrapRef"
      class="y-scrollbar__wrap"
      :style="wrapStyle"
      @scroll="onContainerScroll"
    >
      <div class="y-scrollbar__view">
        <slot />
      </div>
    </div>

    <div
      v-show="hasOverflow"
      ref="trackRef"
      class="y-scrollbar__track"
      aria-hidden="true"
      @click="onTrackClick"
    >
      <div
        class="y-scrollbar__thumb"
        :style="thumbStyle"
        @pointerdown="onThumbPointerDown"
      ></div>
    </div>
  </div>
</template>

<style scoped>
.y-page-progress {
  position: fixed;
  left: 0;
  right: 0;
  z-index: 50;
  height: 2.5px;
  background: transparent;
  pointer-events: none;
}

.y-page-progress__bar {
  width: 100%;
  height: 100%;
  background: var(--accent);
  transform-origin: left center;
  will-change: transform;
}

.y-scrollbar {
  position: relative;
  overflow: hidden;
  border-radius: inherit;
}

.y-scrollbar__wrap {
  width: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none;
}

.y-scrollbar__wrap::-webkit-scrollbar {
  display: none;
}

.y-scrollbar__view {
  min-width: 0;
}

.y-scrollbar__track {
  position: absolute;
  top: 4px;
  right: 3px;
  bottom: 4px;
  width: 7px;
  border-radius: 999px;
  background: transparent;
  opacity: 0;
  transition: opacity 160ms var(--ease-out), background-color 160ms var(--ease-out);
}

.y-scrollbar.is-visible .y-scrollbar__track {
  opacity: 1;
}

.y-scrollbar__track:hover,
.y-scrollbar.is-dragging .y-scrollbar__track {
  background: var(--surface-2);
}

.y-scrollbar__thumb {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  border-radius: 999px;
  background: var(--border-strong);
  cursor: pointer;
  transition: background-color 140ms var(--ease-out);
}

.y-scrollbar__thumb:hover,
.y-scrollbar.is-dragging .y-scrollbar__thumb {
  background: var(--accent);
}
</style>

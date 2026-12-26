<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

defineOptions({ name: 'YImage' })

const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: '' },
  width: { type: String, default: '100%' },
  height: { type: String, default: 'auto' },
  fit: {
    type: String,
    default: 'cover',
    validator: (v) => ['cover', 'contain', 'fill', 'none'].includes(v),
  },
  radius: { type: String, default: 'var(--radius-md)' },
  previewable: Boolean,
})

const MIN_SCALE = 0.25
const MAX_SCALE = 4
const STEP_SCALE = 0.25

const mounted = ref(false)
const loaded = ref(false)
const failed = ref(false)
const previewOpen = ref(false)
const scale = ref(1)

const scalePercent = computed(() => `${Math.round(scale.value * 100)}%`)

function clampScale(next) {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, Math.round(next * 100) / 100))
}

function openPreview() {
  if (!props.previewable || failed.value) return
  scale.value = 1
  previewOpen.value = true
}

function closePreview() {
  previewOpen.value = false
  scale.value = 1
}

function zoomIn() {
  scale.value = clampScale(scale.value + STEP_SCALE)
}

function zoomOut() {
  scale.value = clampScale(scale.value - STEP_SCALE)
}

function resetZoom() {
  scale.value = 1
}

function onWheel(e) {
  if (!previewOpen.value) return
  e.preventDefault()
  if (e.deltaY < 0) zoomIn()
  else zoomOut()
}

function getDownloadName() {
  try {
    const clean = props.src.split('?')[0].split('#')[0]
    const last = clean.split('/').pop()
    if (last && last.includes('.')) return last
  } catch {}
  return props.alt ? `${props.alt.trim().replace(/\s+/g, '-')}.png` : 'image.png'
}

function downloadImage() {
  if (typeof document === 'undefined' || !props.src) return
  const link = document.createElement('a')
  link.href = props.src
  link.download = getDownloadName()
  link.rel = 'noopener noreferrer'
  document.body.appendChild(link)
  link.click()
  link.remove()
}

function onKeydown(e) {
  if (!previewOpen.value) return
  if (e.key === 'Escape') closePreview()
  else if (e.key === '+' || e.key === '=') {
    e.preventDefault()
    zoomIn()
  } else if (e.key === '-') {
    e.preventDefault()
    zoomOut()
  } else if (e.key === '0') {
    e.preventDefault()
    resetZoom()
  }
}

onMounted(() => {
  mounted.value = true
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div
    class="y-image"
    :class="{ 'is-previewable': previewable && !failed }"
    :style="{ width, height, borderRadius: radius }"
    @click="openPreview"
  >
    <div v-if="!loaded && !failed" class="y-image__placeholder" aria-hidden="true"></div>
    <div v-if="failed" class="y-image__fallback">{{ alt || 'Image unavailable' }}</div>
    <img
      v-else
      :src="src"
      :alt="alt"
      class="y-image__img"
      :class="{ 'is-loaded': loaded }"
      :style="{ objectFit: fit }"
      @load="loaded = true"
      @error="failed = true"
    />

    <Teleport v-if="mounted" to="body">
      <Transition name="y-img-pop">
        <div
          v-if="previewOpen"
          class="y-image__lightbox"
          role="dialog"
          aria-modal="true"
          :aria-label="alt || 'Image preview'"
          @click.self="closePreview"
          @wheel.prevent="onWheel"
        >
          <button
            type="button"
            class="y-image__close"
            aria-label="Close preview"
            @click.stop="closePreview"
          >
            ×
          </button>

          <div class="y-image__stage" @click.self="closePreview">
            <img
              :src="src"
              :alt="alt"
              class="y-image__lightbox-img"
              :style="{ transform: `scale(${scale})` }"
              @click.stop
              @dblclick.stop="scale > 1 ? resetZoom() : zoomIn()"
            />
          </div>

          <div class="y-image__toolbar" role="toolbar" aria-label="Image controls" @click.stop>
            <button
              type="button"
              class="y-image__tool-btn"
              aria-label="Zoom out"
              :disabled="scale <= MIN_SCALE"
              @click="zoomOut"
            >
              −
            </button>
            <button
              type="button"
              class="y-image__tool-pct"
              aria-label="Reset zoom"
              title="Reset zoom (0)"
              @click="resetZoom"
            >
              {{ scalePercent }}
            </button>
            <button
              type="button"
              class="y-image__tool-btn"
              aria-label="Zoom in"
              :disabled="scale >= MAX_SCALE"
              @click="zoomIn"
            >
              +
            </button>
            <span class="y-image__tool-sep" aria-hidden="true"></span>
            <button
              type="button"
              class="y-image__tool-btn y-image__tool-download"
              aria-label="Download image"
              title="Download"
              @click="downloadImage"
            >
              ↓
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.y-image {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: var(--surface-2);
  border: 1px solid var(--border);
}

.y-image.is-previewable {
  cursor: zoom-in;
}

.y-image__img {
  display: block;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity 220ms var(--ease-out);
}

.y-image__img.is-loaded {
  opacity: 1;
}

.y-image__placeholder {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, var(--surface-2) 25%, var(--border) 50%, var(--surface-2) 75%);
  background-size: 200% 100%;
  animation: y-shimmer 1.4s infinite linear;
}

.y-image__fallback {
  padding: 16px;
  color: var(--text-3);
  font-size: 12.5px;
  text-align: center;
}

.y-image__lightbox {
  position: fixed;
  inset: 0;
  z-index: 150;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 56px 32px 84px;
  background: rgba(15, 23, 42, 0.78);
  cursor: zoom-out;
}

.y-image__stage {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}

.y-image__lightbox-img {
  max-width: 88vw;
  max-height: 78vh;
  border-radius: var(--radius-md);
  object-fit: contain;
  cursor: default;
  user-select: none;
  transition: transform 160ms var(--ease-out);
}

.y-image__close {
  position: fixed;
  top: 20px;
  right: 24px;
  z-index: 152;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  color: #fff;
  background: rgba(255, 255, 255, 0.16);
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  font-size: 22px;
  line-height: 1;
  transition: background-color 140ms var(--ease-out);
}

.y-image__close:hover {
  background: rgba(255, 255, 255, 0.28);
}

.y-image__toolbar {
  position: fixed;
  bottom: 24px;
  left: 50%;
  z-index: 152;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 40px;
  padding: 0 8px;
  color: #fff;
  background: rgba(15, 23, 42, 0.68);
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 999px;
  cursor: default;
  transform: translateX(-50%);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}

.y-image__tool-btn {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  padding: 0;
  color: #fff;
  background: transparent;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 16px;
  font-weight: 600;
  line-height: 1;
  transition: background-color 140ms var(--ease-out), opacity 140ms var(--ease-out);
}

.y-image__tool-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.18);
}

.y-image__tool-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.y-image__tool-pct {
  min-width: 48px;
  height: 28px;
  padding: 0 6px;
  color: #fff;
  background: transparent;
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  transition: background-color 140ms var(--ease-out);
}

.y-image__tool-pct:hover {
  background: rgba(255, 255, 255, 0.14);
}

.y-image__tool-sep {
  width: 1px;
  height: 16px;
  margin: 0 4px;
  background: rgba(255, 255, 255, 0.24);
}

.y-image__tool-download {
  font-size: 15px;
}

.y-img-pop-enter-active,
.y-img-pop-leave-active {
  transition: opacity 150ms var(--ease-out);
}

.y-img-pop-enter-from,
.y-img-pop-leave-to {
  opacity: 0;
}
</style>

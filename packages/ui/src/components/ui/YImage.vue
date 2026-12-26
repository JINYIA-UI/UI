<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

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

const mounted = ref(false)
const loaded = ref(false)
const failed = ref(false)
const previewOpen = ref(false)

function openPreview() {
  if (!props.previewable || failed.value) return
  previewOpen.value = true
}

function onKeydown(e) {
  if (e.key === 'Escape' && previewOpen.value) previewOpen.value = false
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
        <div v-if="previewOpen" class="y-image__lightbox" role="dialog" aria-modal="true" @click.self="previewOpen = false">
          <button type="button" class="y-image__close" aria-label="Close preview" @click="previewOpen = false">×</button>
          <img :src="src" :alt="alt" class="y-image__lightbox-img" />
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
  display: grid;
  place-items: center;
  padding: 32px;
  background: rgba(15, 23, 42, 0.78);
}

.y-image__lightbox-img {
  max-width: 92vw;
  max-height: 86vh;
  border-radius: var(--radius-md);
  object-fit: contain;
}

.y-image__close {
  position: fixed;
  top: 20px;
  right: 24px;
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
}

.y-image__close:hover {
  background: rgba(255, 255, 255, 0.28);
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

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

defineOptions({ name: 'YWatermark' })

const props = defineProps({
  text: { type: String, default: 'JINYIA UI' },
  fontSize: { type: Number, default: 14 },
  rotate: { type: Number, default: -22 },
  gap: {
    type: Array,
    default: () => [120, 88],
  },
  opacity: { type: Number, default: 0.08 },
  zIndex: { type: Number, default: 9 },
})

const bgUrl = ref('')
const tileWidth = ref(200)
let themeObserver = null

function renderTile() {
  if (typeof document === 'undefined' || !props.text) {
    bgUrl.value = ''
    return
  }
  const gx = Number(props.gap[0]) || 120
  const gy = Number(props.gap[1]) || 88
  const font = getComputedStyle(document.documentElement).getPropertyValue('--font-ui').trim() || 'sans-serif'
  const isDark = document.documentElement.getAttribute('data-theme') === 'night'
  const color = isDark ? `rgba(255, 255, 255, ${props.opacity + 0.02})` : `rgba(15, 23, 42, ${props.opacity})`

  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.font = `600 ${props.fontSize}px ${font}`
  const tw = Math.ceil(ctx.measureText(props.text).width)
  const w = Math.max(120, tw + gx)
  const h = Math.max(80, props.fontSize + gy)
  const dpr = Math.min(window.devicePixelRatio || 1, 2)

  canvas.width = w * dpr
  canvas.height = h * dpr
  ctx.scale(dpr, dpr)
  ctx.translate(w / 2, h / 2)
  ctx.rotate((props.rotate * Math.PI) / 180)
  ctx.font = `600 ${props.fontSize}px ${font}`
  ctx.fillStyle = color
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(props.text, 0, 0)

  tileWidth.value = w
  bgUrl.value = canvas.toDataURL()
}

watch(() => [props.text, props.fontSize, props.rotate, props.gap, props.opacity], renderTile, { deep: true })

onMounted(() => {
  renderTile()
  if (typeof MutationObserver !== 'undefined') {
    themeObserver = new MutationObserver(renderTile)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  }
})

onBeforeUnmount(() => {
  if (themeObserver) themeObserver.disconnect()
})
</script>

<template>
  <div class="y-watermark">
    <slot></slot>
    <div
      v-if="bgUrl"
      class="y-watermark__layer"
      aria-hidden="true"
      :style="{
        zIndex,
        backgroundImage: `url(${bgUrl})`,
        backgroundSize: `${tileWidth}px`,
      }"
    ></div>
  </div>
</template>

<style scoped>
.y-watermark {
  position: relative;
  overflow: hidden;
}

.y-watermark__layer {
  position: absolute;
  inset: 0;
  background-repeat: repeat;
  pointer-events: none;
}
</style>

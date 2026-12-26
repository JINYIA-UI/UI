<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

defineOptions({ name: 'YCarousel' })

const props = defineProps({
  modelValue: { type: Number, default: 0 },
  items: { type: Array, default: () => [] },
  autoplay: Boolean,
  interval: { type: Number, default: 4000 },
  height: { type: String, default: '200px' },
  showArrows: { type: Boolean, default: true },
  showIndicators: { type: Boolean, default: true },
})

const emit = defineEmits(['update:modelValue', 'change'])

const active = ref(props.modelValue)
let timer = null

watch(
  () => props.modelValue,
  (v) => {
    active.value = v
  },
)

function go(index) {
  const len = props.items.length
  if (!len) return
  const next = ((index % len) + len) % len
  active.value = next
  emit('update:modelValue', next)
  emit('change', next)
}

function prev() {
  go(active.value - 1)
}

function next() {
  go(active.value + 1)
}

function startTimer() {
  stopTimer()
  if (props.autoplay && props.items.length > 1) {
    timer = setInterval(next, props.interval)
  }
}

function stopTimer() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

watch(() => [props.autoplay, props.interval, props.items.length], startTimer)

onMounted(startTimer)
onBeforeUnmount(stopTimer)
</script>

<template>
  <div
    class="y-carousel"
    :style="{ height }"
    role="region"
    aria-roledescription="carousel"
    @mouseenter="stopTimer"
    @mouseleave="startTimer"
  >
    <div
      class="y-carousel__track"
      :style="{ transform: `translateX(-${active * 100}%)` }"
    >
      <div
        v-for="(item, idx) in items"
        :key="item.key ?? idx"
        class="y-carousel__slide"
        :style="item.bg ? { background: item.bg } : undefined"
      >
        <slot name="slide" :item="item" :index="idx">
          <div class="y-carousel__content">
            <span v-if="item.badge" class="y-carousel__badge">{{ item.badge }}</span>
            <h3 v-if="item.title">{{ item.title }}</h3>
            <p v-if="item.description">{{ item.description }}</p>
          </div>
        </slot>
      </div>
    </div>

    <template v-if="showArrows && items.length > 1">
      <button type="button" class="y-carousel__arrow is-prev" aria-label="Previous slide" @click="prev">‹</button>
      <button type="button" class="y-carousel__arrow is-next" aria-label="Next slide" @click="next">›</button>
    </template>

    <div v-if="showIndicators && items.length > 1" class="y-carousel__dots" role="tablist">
      <button
        v-for="(item, idx) in items"
        :key="idx"
        type="button"
        role="tab"
        class="y-carousel__dot"
        :class="{ 'is-active': idx === active }"
        :aria-selected="idx === active"
        :aria-label="`Slide ${idx + 1}`"
        @click="go(idx)"
      ></button>
    </div>
  </div>
</template>

<style scoped>
.y-carousel {
  position: relative;
  overflow: hidden;
  width: 100%;
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}

.y-carousel__track {
  display: flex;
  height: 100%;
  transition: transform 360ms var(--ease-out);
}

.y-carousel__slide {
  flex: 0 0 100%;
  display: grid;
  place-items: center;
  height: 100%;
  padding: 24px 52px;
  text-align: center;
}

.y-carousel__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.y-carousel__badge {
  padding: 2px 9px;
  color: var(--accent-ink);
  background: var(--accent-soft);
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 650;
}

.y-carousel__content h3 {
  margin: 0;
  color: var(--text);
  font-size: 18px;
  font-weight: 760;
}

.y-carousel__content p {
  margin: 0;
  max-width: 44ch;
  color: var(--text-2);
  font-size: 13.5px;
}

.y-carousel__arrow {
  position: absolute;
  top: 50%;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 999px;
  cursor: pointer;
  font-size: 20px;
  line-height: 1;
  transform: translateY(-50%);
  transition: border-color 140ms var(--ease-out), color 140ms var(--ease-out);
}

.y-carousel__arrow:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.y-carousel__arrow.is-prev { left: 12px; }
.y-carousel__arrow.is-next { right: 12px; }

.y-carousel__dots {
  position: absolute;
  left: 50%;
  bottom: 12px;
  display: flex;
  gap: 6px;
  transform: translateX(-50%);
}

.y-carousel__dot {
  width: 16px;
  height: 4px;
  padding: 0;
  background: var(--border-strong);
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  transition: width 180ms var(--ease-out), background-color 180ms var(--ease-out);
}

.y-carousel__dot.is-active {
  width: 28px;
  background: var(--accent);
}
</style>

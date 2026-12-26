<script setup>
import { computed, ref, watch } from 'vue'

defineOptions({ name: 'YAvatar' })

const props = defineProps({
  src: { type: String, default: '' },
  alt: { type: String, default: '' },
  name: { type: String, default: '' },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
  shape: {
    type: String,
    default: 'circle',
    validator: (value) => ['circle', 'rounded'].includes(value),
  },
})

const imgFailed = ref(false)

watch(
  () => props.src,
  () => {
    imgFailed.value = false
  },
)

const initials = computed(() => {
  const clean = (props.name || props.alt || '').trim()
  if (!clean) return 'U'
  const parts = clean.split(/\s+/).filter(Boolean)
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  return clean.slice(0, 2).toUpperCase()
})

const showImage = computed(() => Boolean(props.src) && !imgFailed.value)
</script>

<template>
  <span
    class="y-avatar"
    :class="[`y-avatar--${size}`, `y-avatar--${shape}`]"
    :aria-label="alt || name || 'Avatar'"
    role="img"
  >
    <img
      v-if="showImage"
      :src="src"
      :alt="alt || name"
      class="y-avatar__img"
      @error="imgFailed = true"
    />
    <span v-else class="y-avatar__text">{{ initials }}</span>
  </span>
</template>

<style scoped>
.y-avatar {
  display: inline-grid;
  flex: none;
  place-items: center;
  overflow: hidden;
  color: var(--accent-ink);
  background: var(--accent-soft);
  font-family: var(--font-ui);
  font-weight: 720;
  line-height: 1;
  user-select: none;
}

.y-avatar--sm {
  width: 32px;
  height: 32px;
  font-size: 11.5px;
}

.y-avatar--md {
  width: 40px;
  height: 40px;
  font-size: 14px;
}

.y-avatar--lg {
  width: 48px;
  height: 48px;
  font-size: 16px;
}

.y-avatar--circle {
  border-radius: 50%;
}

.y-avatar--rounded {
  border-radius: 12px;
}

.y-avatar__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>

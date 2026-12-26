<script setup>
import { computed, ref } from 'vue'

defineOptions({ name: 'YRate' })

const model = defineModel({ type: Number, default: 0 })

const props = defineProps({
  count: { type: Number, default: 5 },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
  allowClear: { type: Boolean, default: true },
  readonly: Boolean,
  disabled: Boolean,
  texts: { type: Array, default: () => [] },
})

const emit = defineEmits(['change'])

const hovered = ref(0)

const total = computed(() => Math.max(1, Math.min(10, Math.floor(props.count))))
const activeValue = computed(() => (hovered.value > 0 ? hovered.value : model.value))
const labelText = computed(() => {
  const idx = Math.round(activeValue.value) - 1
  if (idx >= 0 && props.texts[idx]) return props.texts[idx]
  return ''
})

const interactive = computed(() => !props.readonly && !props.disabled)

function pick(star) {
  if (!interactive.value) return
  const next = props.allowClear && model.value === star ? 0 : star
  model.value = next
  emit('change', next)
}

function onHover(star) {
  if (!interactive.value) return
  hovered.value = star
}

function onLeave() {
  hovered.value = 0
}

function onKeydown(event) {
  if (!interactive.value) return
  if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
    event.preventDefault()
    const next = Math.min(total.value, model.value + 1)
    model.value = next
    emit('change', next)
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
    event.preventDefault()
    const next = Math.max(0, model.value - 1)
    model.value = next
    emit('change', next)
  }
}
</script>

<template>
  <div
    class="y-rate"
    :class="[`y-rate--${size}`, { 'is-disabled': disabled, 'is-readonly': readonly }]"
    role="slider"
    :aria-valuemin="0"
    :aria-valuemax="total"
    :aria-valuenow="model"
    :aria-disabled="disabled ? 'true' : undefined"
    :tabindex="interactive ? 0 : -1"
    @mouseleave="onLeave"
    @keydown="onKeydown"
  >
    <div class="y-rate__stars">
      <button
        v-for="star in total"
        :key="star"
        type="button"
        class="y-rate__star"
        :class="{ 'is-active': star <= activeValue }"
        :disabled="disabled"
        :tabindex="-1"
        :aria-label="`${star} of ${total}`"
        @mouseenter="onHover(star)"
        @click="pick(star)"
      >
        ★
      </button>
    </div>
    <span v-if="labelText" class="y-rate__text">{{ labelText }}</span>
  </div>
</template>

<style scoped>
.y-rate {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  outline: none;
  border-radius: var(--radius-xs);
}

.y-rate:focus-visible {
  box-shadow: 0 0 0 2px var(--accent-ring);
}

.y-rate__stars {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.y-rate__star {
  display: grid;
  place-items: center;
  padding: 0 1px;
  color: var(--border-strong);
  background: transparent;
  border: 0;
  cursor: pointer;
  font-size: 22px;
  line-height: 1;
  transition: color 140ms var(--ease-out), transform 160ms var(--ease-out);
}

.y-rate--sm .y-rate__star {
  font-size: 17px;
}

.y-rate--lg .y-rate__star {
  font-size: 28px;
}

.y-rate__star.is-active {
  color: var(--amber);
}

.y-rate:not(.is-disabled):not(.is-readonly) .y-rate__star:hover {
  transform: scale(1.18);
}

.y-rate:not(.is-disabled):not(.is-readonly) .y-rate__star:active {
  transform: scale(0.95);
}

.y-rate.is-readonly .y-rate__star {
  cursor: default;
}

.y-rate.is-disabled {
  opacity: 0.48;
}

.y-rate.is-disabled .y-rate__star {
  cursor: not-allowed;
}

.y-rate__text {
  color: var(--text-2);
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
}
</style>

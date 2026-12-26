<script setup>
import { computed } from 'vue'

defineOptions({ name: 'YPagination' })

const model = defineModel({ type: Number, default: 1 })

const props = defineProps({
  total: { type: Number, default: 0 },
  pageSize: { type: Number, default: 10 },
  siblingCount: { type: Number, default: 1 },
  disabled: Boolean,
})

const emit = defineEmits(['change'])

const pageCount = computed(() => {
  const size = Math.max(1, Number(props.pageSize) || 10)
  return Math.max(1, Math.ceil(Math.max(0, Number(props.total) || 0) / size))
})

const current = computed(() => Math.min(Math.max(1, Math.round(model.value || 1)), pageCount.value))

const tokens = computed(() => {
  const totalPages = pageCount.value
  const siblings = Math.max(0, props.siblingCount)
  const totalSlots = siblings * 2 + 5

  if (totalPages <= totalSlots) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const left = Math.max(current.value - siblings, 1)
  const right = Math.min(current.value + siblings, totalPages)
  const showLeftDots = left > 2
  const showRightDots = right < totalPages - 1

  if (!showLeftDots && showRightDots) {
    const end = 3 + siblings * 2
    return [...Array.from({ length: end }, (_, i) => i + 1), 'dots-right', totalPages]
  }

  if (showLeftDots && !showRightDots) {
    const start = totalPages - (2 + siblings * 2)
    return [1, 'dots-left', ...Array.from({ length: totalPages - start + 1 }, (_, i) => start + i)]
  }

  return [
    1,
    'dots-left',
    ...Array.from({ length: right - left + 1 }, (_, i) => left + i),
    'dots-right',
    totalPages,
  ]
})

function goTo(page) {
  if (props.disabled) return
  const next = Math.min(Math.max(1, page), pageCount.value)
  if (next === current.value) return
  model.value = next
  emit('change', next)
}
</script>

<template>
  <nav class="y-pagination" :class="{ 'is-disabled': disabled }" aria-label="Pagination">
    <button
      type="button"
      class="y-pagination__btn y-pagination__nav"
      :disabled="disabled || current <= 1"
      aria-label="Previous page"
      @click="goTo(current - 1)"
    >
      ‹
    </button>

    <template v-for="token in tokens" :key="token">
      <span v-if="typeof token === 'string'" class="y-pagination__dots" aria-hidden="true">…</span>
      <button
        v-else
        type="button"
        class="y-pagination__btn"
        :class="{ 'is-active': token === current }"
        :disabled="disabled"
        :aria-current="token === current ? 'page' : undefined"
        :aria-label="`Page ${token}`"
        @click="goTo(token)"
      >
        {{ token }}
      </button>
    </template>

    <button
      type="button"
      class="y-pagination__btn y-pagination__nav"
      :disabled="disabled || current >= pageCount"
      aria-label="Next page"
      @click="goTo(current + 1)"
    >
      ›
    </button>
  </nav>
</template>

<style scoped>
.y-pagination {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.y-pagination.is-disabled {
  opacity: 0.52;
}

.y-pagination__btn {
  display: inline-grid;
  place-items: center;
  min-width: 34px;
  height: 34px;
  padding: 0 10px;
  color: var(--text-2);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  font-family: var(--font-ui);
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  cursor: pointer;
  transition: color 150ms var(--ease-out), background-color 150ms var(--ease-out), border-color 150ms var(--ease-out), box-shadow 150ms var(--ease-out), transform 100ms var(--ease-out);
}

.y-pagination__btn:active:not(:disabled) {
  transform: scale(0.95);
}

.y-pagination__nav {
  padding: 0;
  font-size: 17px;
  font-weight: 500;
}

.y-pagination__btn:hover:not(:disabled):not(.is-active) {
  color: var(--accent);
  background: var(--accent-soft);
  border-color: transparent;
}

.y-pagination__btn.is-active {
  color: var(--button-primary-text);
  background: var(--button-primary);
  border-color: var(--button-primary);
  box-shadow: var(--button-primary-shadow);
}

.y-pagination__btn:disabled {
  color: var(--text-3);
  opacity: 0.48;
  cursor: not-allowed;
}

.y-pagination__dots {
  display: inline-grid;
  place-items: center;
  min-width: 24px;
  height: 34px;
  color: var(--text-3);
  font-size: 13px;
  user-select: none;
}
</style>

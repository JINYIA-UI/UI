<script setup>
defineOptions({ name: 'YBreadcrumb' })

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
  separator: { type: String, default: '/' },
  label: { type: String, default: 'Breadcrumb' },
})

const emit = defineEmits(['select'])

function isLast(index) {
  return index === props.items.length - 1
}

function onSelect(item, index, event) {
  if (item.disabled || isLast(index)) {
    event.preventDefault()
    return
  }
  if (!item.href) {
    event.preventDefault()
  }
  emit('select', item, index)
}
</script>

<template>
  <nav class="y-breadcrumb" :aria-label="label">
    <ol class="y-breadcrumb__list">
      <li
        v-for="(item, index) in items"
        :key="`${item.label}-${index}`"
        class="y-breadcrumb__item"
      >
        <span v-if="isLast(index)" class="y-breadcrumb__current" aria-current="page">
          {{ item.label }}
        </span>
        <a
          v-else-if="item.href && !item.disabled"
          class="y-breadcrumb__link"
          :href="item.href"
          @click="onSelect(item, index, $event)"
        >
          {{ item.label }}
        </a>
        <button
          v-else
          type="button"
          class="y-breadcrumb__link"
          :class="{ 'is-disabled': item.disabled }"
          :disabled="item.disabled"
          @click="onSelect(item, index, $event)"
        >
          {{ item.label }}
        </button>

        <span v-if="!isLast(index)" class="y-breadcrumb__sep" aria-hidden="true">
          {{ separator }}
        </span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.y-breadcrumb__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.y-breadcrumb__item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  line-height: 1.4;
}

.y-breadcrumb__link {
  padding: 2px 4px;
  color: var(--text-3);
  background: transparent;
  border: 0;
  border-radius: 6px;
  font-family: inherit;
  font-size: inherit;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
}

.y-breadcrumb__link:hover:not(:disabled) {
  color: var(--text);
  background: var(--surface-2);
}

.y-breadcrumb__link.is-disabled,
.y-breadcrumb__link:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.y-breadcrumb__current {
  padding: 2px 4px;
  color: var(--accent);
  font-weight: 650;
}

.y-breadcrumb__sep {
  color: var(--border-strong);
  font-size: 12px;
  user-select: none;
}
</style>

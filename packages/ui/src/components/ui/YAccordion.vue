<script setup>
defineOptions({ name: 'YAccordion' })

const props = defineProps({
  modelValue: {
    type: [String, Array],
    default: '',
  },
  items: {
    type: Array,
    default: () => [],
  },
  multiple: Boolean,
})

const emit = defineEmits(['update:modelValue', 'change'])

function isOpen(value) {
  if (props.multiple) {
    return Array.isArray(props.modelValue) && props.modelValue.includes(value)
  }
  return props.modelValue === value
}

function toggle(value) {
  let next
  if (props.multiple) {
    const current = Array.isArray(props.modelValue) ? [...props.modelValue] : []
    const idx = current.indexOf(value)
    if (idx === -1) current.push(value)
    else current.splice(idx, 1)
    next = current
  } else {
    next = props.modelValue === value ? '' : value
  }
  emit('update:modelValue', next)
  emit('change', next)
}
</script>

<template>
  <div class="y-accordion">
    <div
      v-for="item in items"
      :key="item.value"
      class="y-accordion__item"
      :class="{ 'is-open': isOpen(item.value) }"
    >
      <button
        type="button"
        class="y-accordion__trigger"
        :aria-expanded="isOpen(item.value)"
        @click="toggle(item.value)"
      >
        <span class="y-accordion__title">{{ item.title }}</span>
        <span class="y-accordion__caret" aria-hidden="true"></span>
      </button>

      <div class="y-accordion__collapse" :class="{ 'is-open': isOpen(item.value) }">
        <div class="y-accordion__inner">
          <div class="y-accordion__panel">
            <slot :name="item.value" :item="item">
              <p>{{ item.content }}</p>
            </slot>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.y-accordion {
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow: hidden;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}

.y-accordion__item + .y-accordion__item {
  border-top: 1px solid var(--border);
}

.y-accordion__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding: 13px 16px;
  color: var(--text);
  background: transparent;
  border: 0;
  cursor: pointer;
  font-size: 13.5px;
  font-weight: 650;
  line-height: 1.4;
  text-align: left;
  transition: background-color var(--dur-1) var(--ease-out), color var(--dur-1) var(--ease-out);
}

.y-accordion__trigger:hover {
  background: var(--surface-2);
}

.y-accordion__item.is-open .y-accordion__trigger {
  color: var(--accent);
}

.y-accordion__caret {
  flex: none;
  width: 7px;
  height: 7px;
  margin-right: 2px;
  border-right: 1.75px solid currentColor;
  border-bottom: 1.75px solid currentColor;
  transform: translateY(-2px) rotate(45deg);
  transition: transform 200ms var(--ease-out);
}

.y-accordion__item.is-open .y-accordion__caret {
  transform: translateY(2px) rotate(-135deg);
}

.y-accordion__collapse {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 220ms var(--ease-out), opacity 180ms var(--ease-out);
}

.y-accordion__collapse.is-open {
  grid-template-rows: 1fr;
  opacity: 1;
}

.y-accordion__inner {
  min-height: 0;
  overflow: hidden;
}

.y-accordion__panel {
  padding: 0 16px 14px;
  color: var(--text-2);
  font-size: 13px;
  line-height: 1.65;
}
</style>

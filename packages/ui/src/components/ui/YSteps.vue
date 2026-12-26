<script setup>
defineOptions({ name: 'YSteps' })

const props = defineProps({
  current: { type: Number, default: 1 },
  items: {
    type: Array,
    default: () => [],
  },
  direction: {
    type: String,
    default: 'horizontal',
    validator: (value) => ['horizontal', 'vertical'].includes(value),
  },
  clickable: Boolean,
})

const emit = defineEmits(['update:current', 'change'])

function statusOf(index) {
  const stepNum = index + 1
  if (stepNum < props.current) return 'done'
  if (stepNum === props.current) return 'active'
  return 'pending'
}

function onSelect(index) {
  if (!props.clickable) return
  const next = index + 1
  if (next === props.current) return
  emit('update:current', next)
  emit('change', next)
}
</script>

<template>
  <ol class="y-steps" :class="`y-steps--${direction}`">
    <li
      v-for="(item, index) in items"
      :key="item.value ?? item.title ?? index"
      class="y-steps__item"
      :class="[`is-${statusOf(index)}`, { 'is-clickable': clickable }]"
    >
      <div class="y-steps__rail">
        <button
          v-if="clickable"
          type="button"
          class="y-steps__node"
          :aria-current="statusOf(index) === 'active' ? 'step' : undefined"
          @click="onSelect(index)"
        >
          <span v-if="statusOf(index) === 'done'" class="y-steps__check" aria-hidden="true"></span>
          <span v-else>{{ index + 1 }}</span>
        </button>
        <div
          v-else
          class="y-steps__node"
          :aria-current="statusOf(index) === 'active' ? 'step' : undefined"
        >
          <span v-if="statusOf(index) === 'done'" class="y-steps__check" aria-hidden="true"></span>
          <span v-else>{{ index + 1 }}</span>
        </div>

        <span
          v-if="index < items.length - 1"
          class="y-steps__line"
          :class="{ 'is-filled': statusOf(index) === 'done' }"
          aria-hidden="true"
        ></span>
      </div>

      <div class="y-steps__content" @click="onSelect(index)">
        <p class="y-steps__title">{{ item.title }}</p>
        <p v-if="item.description" class="y-steps__desc">{{ item.description }}</p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.y-steps {
  display: flex;
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

.y-steps--horizontal {
  flex-direction: row;
  align-items: flex-start;
  gap: 0;
}

.y-steps--horizontal .y-steps__item {
  flex: 1 1 0;
  min-width: 0;
  padding-right: 12px;
}

.y-steps--horizontal .y-steps__item:last-child {
  flex: 0 0 auto;
  padding-right: 0;
}

.y-steps--horizontal .y-steps__rail {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.y-steps--horizontal .y-steps__line {
  flex: 1 1 auto;
  height: 2px;
  background: var(--border);
  border-radius: var(--radius-pill);
  transition: background-color 220ms var(--ease-out);
}

.y-steps--vertical {
  flex-direction: column;
}

.y-steps--vertical .y-steps__item {
  display: flex;
  align-items: stretch;
  gap: 12px;
}

.y-steps--vertical .y-steps__rail {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.y-steps--vertical .y-steps__line {
  flex: 1 1 auto;
  width: 2px;
  min-height: 24px;
  margin-bottom: 6px;
  background: var(--border);
  border-radius: var(--radius-pill);
  transition: background-color 220ms var(--ease-out);
}

.y-steps--vertical .y-steps__content {
  padding-top: 4px;
  padding-bottom: 20px;
}

.y-steps--vertical .y-steps__item:last-child .y-steps__content {
  padding-bottom: 0;
}

.y-steps__line.is-filled {
  background: var(--accent);
}

.y-steps__node {
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  color: var(--text-3);
  background: var(--surface-2);
  border: 1.5px solid var(--border-strong);
  border-radius: 50%;
  font-family: var(--font-ui);
  font-size: 12px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  transition: color 200ms var(--ease-out), background-color 200ms var(--ease-out), border-color 200ms var(--ease-out), box-shadow 200ms var(--ease-out);
}

.y-steps__item.is-clickable .y-steps__node,
.y-steps__item.is-clickable .y-steps__content {
  cursor: pointer;
}

.y-steps__item.is-active .y-steps__node {
  color: var(--button-primary-text);
  background: var(--accent);
  border-color: var(--accent);
  box-shadow: 0 0 0 4px var(--accent-soft);
}

.y-steps__item.is-done .y-steps__node {
  color: var(--accent);
  background: var(--accent-soft);
  border-color: var(--accent);
}

.y-steps__check {
  width: 10px;
  height: 6px;
  border-bottom: 2px solid currentColor;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg) translate(1px, -1px);
}

.y-steps__title {
  color: var(--text-3);
  font-size: 13px;
  font-weight: 650;
  line-height: 1.35;
}

.y-steps__item.is-active .y-steps__title,
.y-steps__item.is-done .y-steps__title {
  color: var(--text);
}

.y-steps__desc {
  margin-top: 3px;
  color: var(--text-3);
  font-size: 12px;
  line-height: 1.45;
}

@media (max-width: 600px) {
  .y-steps--horizontal {
    flex-direction: column;
  }

  .y-steps--horizontal .y-steps__item {
    display: flex;
    align-items: stretch;
    gap: 12px;
    padding-right: 0;
  }

  .y-steps--horizontal .y-steps__rail {
    flex-direction: column;
    gap: 6px;
    margin-bottom: 0;
  }

  .y-steps--horizontal .y-steps__line {
    width: 2px;
    height: auto;
    min-height: 20px;
    margin-bottom: 6px;
  }

  .y-steps--horizontal .y-steps__content {
    padding-top: 4px;
    padding-bottom: 18px;
  }
}
</style>

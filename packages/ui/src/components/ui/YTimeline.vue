<script setup>
defineOptions({ name: 'YTimeline' })

defineProps({
  items: { type: Array, default: () => [] },
})
</script>

<template>
  <ol class="y-timeline">
    <li
      v-for="(item, idx) in items"
      :key="item.id ?? `${item.title}-${idx}`"
      class="y-timeline__item"
      :class="`is-${item.tone || 'accent'}`"
    >
      <div class="y-timeline__rail" aria-hidden="true">
        <span class="y-timeline__node"></span>
        <span v-if="idx < items.length - 1" class="y-timeline__line"></span>
      </div>

      <div class="y-timeline__content">
        <div class="y-timeline__head">
          <strong class="y-timeline__title">{{ item.title }}</strong>
          <span v-if="item.time" class="y-timeline__time">{{ item.time }}</span>
        </div>
        <p v-if="item.description" class="y-timeline__desc">{{ item.description }}</p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.y-timeline {
  display: flex;
  flex-direction: column;
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

.y-timeline__item {
  --_tone: var(--accent);

  display: flex;
  align-items: stretch;
  gap: 14px;
}

.y-timeline__item.is-success { --_tone: var(--green); }
.y-timeline__item.is-warning { --_tone: var(--amber); }
.y-timeline__item.is-danger { --_tone: var(--red); }
.y-timeline__item.is-neutral { --_tone: var(--border-strong); }

.y-timeline__rail {
  display: flex;
  flex: none;
  flex-direction: column;
  align-items: center;
  width: 16px;
}

.y-timeline__node {
  flex: none;
  width: 12px;
  height: 12px;
  margin-top: 4px;
  background: var(--surface);
  border: 2.5px solid var(--_tone);
  border-radius: 50%;
  box-shadow: 0 0 0 3px var(--surface);
  transition: transform 160ms var(--ease-out), background-color 160ms var(--ease-out);
}

.y-timeline__item:hover .y-timeline__node {
  background: var(--_tone);
  transform: scale(1.12);
}

.y-timeline__line {
  flex: 1 1 auto;
  width: 2px;
  min-height: 22px;
  margin-top: 4px;
  background: var(--border);
  border-radius: var(--radius-pill);
}

.y-timeline__content {
  flex: 1 1 auto;
  min-width: 0;
  padding-bottom: 20px;
}

.y-timeline__item:last-child .y-timeline__content {
  padding-bottom: 0;
}

.y-timeline__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px 12px;
}

.y-timeline__title {
  color: var(--text);
  font-size: 13.5px;
  font-weight: 680;
  line-height: 1.4;
}

.y-timeline__time {
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}

.y-timeline__desc {
  margin-top: 4px;
  color: var(--text-2);
  font-size: 12.5px;
  line-height: 1.6;
}
</style>

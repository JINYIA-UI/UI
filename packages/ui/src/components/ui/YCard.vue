<script setup>
defineOptions({ name: 'YCard' })

defineProps({
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  padding: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
  hoverable: Boolean,
})
</script>

<template>
  <section class="y-card" :class="[`y-card--${padding}`, { 'is-hoverable': hoverable }]">
    <header v-if="title || subtitle || $slots.header || $slots.extra" class="y-card__head">
      <div class="y-card__titles">
        <slot name="header">
          <h3 v-if="title" class="y-card__title">{{ title }}</h3>
          <p v-if="subtitle" class="y-card__subtitle">{{ subtitle }}</p>
        </slot>
      </div>
      <div v-if="$slots.extra" class="y-card__extra">
        <slot name="extra" />
      </div>
    </header>

    <div class="y-card__body">
      <slot />
    </div>

    <footer v-if="$slots.footer" class="y-card__foot">
      <slot name="footer" />
    </footer>
  </section>
</template>

<style scoped>
.y-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition: border-color var(--dur-1) var(--ease-out), box-shadow var(--dur-2) var(--ease-out);
}

.y-card.is-hoverable:hover {
  border-color: var(--accent);
  box-shadow: var(--shadow-md);
}

.y-card--sm .y-card__head,
.y-card--sm .y-card__body,
.y-card--sm .y-card__foot {
  padding-right: 14px;
  padding-left: 14px;
}

.y-card--sm .y-card__head { padding-top: 12px; }
.y-card--sm .y-card__body { padding-top: 12px; padding-bottom: 12px; }
.y-card--sm .y-card__foot { padding-top: 10px; padding-bottom: 12px; }

.y-card--md .y-card__head,
.y-card--md .y-card__body,
.y-card--md .y-card__foot {
  padding-right: 20px;
  padding-left: 20px;
}

.y-card--md .y-card__head { padding-top: 18px; }
.y-card--md .y-card__body { padding-top: 16px; padding-bottom: 18px; }
.y-card--md .y-card__foot { padding-top: 12px; padding-bottom: 16px; }

.y-card--lg .y-card__head,
.y-card--lg .y-card__body,
.y-card--lg .y-card__foot {
  padding-right: 24px;
  padding-left: 24px;
}

.y-card--lg .y-card__head { padding-top: 22px; }
.y-card--lg .y-card__body { padding-top: 18px; padding-bottom: 22px; }
.y-card--lg .y-card__foot { padding-top: 14px; padding-bottom: 20px; }

.y-card__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.y-card__titles {
  min-width: 0;
}

.y-card__title {
  color: var(--text);
  font-size: 15px;
  font-weight: 730;
  line-height: 1.35;
}

.y-card__subtitle {
  margin-top: 3px;
  color: var(--text-3);
  font-size: 12.5px;
  line-height: 1.5;
}

.y-card__body {
  flex: 1 1 auto;
  color: var(--text-2);
  font-size: 13.5px;
  line-height: 1.65;
}

.y-card__foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  border-top: 1px solid var(--hairline);
}
</style>

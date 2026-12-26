<script setup>
import { ref } from 'vue'

defineOptions({ name: 'YAlert' })

defineProps({
  tone: {
    type: String,
    default: 'info',
    validator: (value) => ['info', 'success', 'warning', 'danger', 'neutral'].includes(value),
  },
  title: { type: String, default: '' },
  closable: Boolean,
  compact: Boolean,
})

const emit = defineEmits(['close'])
const visible = ref(true)

function close() {
  visible.value = false
  emit('close')
}
</script>

<template>
  <Transition name="y-alert">
    <div
      v-if="visible"
      class="y-alert"
      :class="[`y-alert--${tone}`, { 'is-compact': compact }]"
      :role="tone === 'danger' ? 'alert' : 'status'"
    >
      <div class="y-alert__body">
        <strong v-if="title" class="y-alert__title">{{ title }}</strong>
        <div v-if="$slots.default" class="y-alert__content">
          <slot />
        </div>
      </div>

      <button
        v-if="closable"
        type="button"
        class="y-alert__close"
        aria-label="关闭提示"
        @click="close"
      >
        <span aria-hidden="true">×</span>
      </button>
    </div>
  </Transition>
</template>

<style scoped>
.y-alert {
  --_fg: var(--accent-ink);
  --_bg: var(--accent-soft);

  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  color: var(--_fg);
  background: var(--_bg);
  border-radius: var(--radius-md);
  font-size: 12px;
  line-height: 1.65;
}

.y-alert.is-compact {
  padding: 9px 12px;
  font-size: 11.5px;
}

.y-alert--info {
  --_fg: var(--accent-ink);
  --_bg: var(--accent-soft);
}

.y-alert--success {
  --_fg: var(--green);
  --_bg: var(--green-soft);
}

.y-alert--warning {
  --_fg: var(--amber);
  --_bg: var(--amber-soft);
}

.y-alert--danger {
  --_fg: var(--red);
  --_bg: var(--red-soft);
}

.y-alert--neutral {
  --_fg: var(--text-2);
  --_bg: var(--surface-2);
}

.y-alert__body {
  flex: 1 1 auto;
  min-width: 0;
}

.y-alert__title {
  display: block;
  margin-bottom: 1px;
  color: currentColor;
  font-size: 12.5px;
  font-weight: 700;
  line-height: 1.45;
}

.y-alert__content {
  color: currentColor;
}

.y-alert__close {
  display: grid;
  flex: none;
  place-items: center;
  width: 22px;
  height: 22px;
  margin: -1px -3px 0 0;
  padding: 0;
  color: currentColor;
  background: transparent;
  border: 0;
  border-radius: 50%;
  cursor: pointer;
  opacity: 0.65;
  transition: opacity 140ms var(--ease-out), background-color 140ms var(--ease-out);
}

.y-alert__close span {
  font-size: 16px;
  line-height: 1;
  transform: translateY(-0.5px);
}

.y-alert__close:hover {
  background: var(--hairline);
  opacity: 1;
}

.y-alert-enter-active,
.y-alert-leave-active {
  transition: opacity 180ms var(--ease-out), transform 180ms var(--ease-out);
}

.y-alert-enter-from,
.y-alert-leave-to {
  opacity: 0;
  transform: scale(0.97);
}
</style>

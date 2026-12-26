<script setup>
import { onMounted, ref } from 'vue'
import { dismissToast, pauseToast, resumeToast, useToast } from '../../composables/useToast'

defineOptions({ name: 'YToastHost' })

const { toasts } = useToast()
const mounted = ref(false)

onMounted(() => {
  mounted.value = true
})

function onFocusOut(event, id) {
  if (event.currentTarget.contains(event.relatedTarget)) return
  resumeToast(id)
}

function onKeydown(event, id) {
  if (event.key === 'Escape') {
    event.stopPropagation()
    dismissToast(id)
  }
}
</script>

<template>
  <Teleport v-if="mounted" to="body">
    <div class="toast-host" aria-live="polite" aria-atomic="false">
      <TransitionGroup name="y-toast">
        <article
          v-for="toast in toasts"
          :key="toast.id"
          class="y-toast"
          :class="`y-toast--${toast.tone}`"
          @mouseenter="pauseToast(toast.id)"
          @mouseleave="resumeToast(toast.id)"
          @focusin="pauseToast(toast.id)"
          @focusout="onFocusOut($event, toast.id)"
          @keydown="onKeydown($event, toast.id)"
        >
          <div class="y-toast__copy">
            <p v-if="toast.eyebrow" class="y-toast__eyebrow">{{ toast.eyebrow }}</p>
            <h2 class="y-toast__title">{{ toast.title }}</h2>
            <p v-if="toast.message" class="y-toast__message">{{ toast.message }}</p>
          </div>

          <button
            type="button"
            class="y-toast__close"
            aria-label="关闭提示"
            @click="dismissToast(toast.id)"
          >
            <span aria-hidden="true">×</span>
          </button>
        </article>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.toast-host {
  position: fixed;
  bottom: 25px;
  left: 50%;
  z-index: 250;
  display: flex;
  flex-direction: column-reverse;
  gap: 10px;
  width: min(420px, calc(100vw - 28px));
  pointer-events: none;
  transform: translateX(-50%);
}

.y-toast {
  --_tone: #699ef5;

  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 26px;
  gap: 10px;
  align-items: start;
  padding: 12px 10px 13px 16px;
  overflow: hidden;
  color: #ffffff;
  background: #272a30;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.26);
  pointer-events: auto;
}

.y-toast--moss {
  --_tone: #62d39b;
}

.y-toast--cinnabar {
  --_tone: #ff8a90;
}

.y-toast--ochre {
  --_tone: #f0b45a;
}

.y-toast--indigo {
  --_tone: #699ef5;
}

.y-toast__copy {
  min-width: 0;
}

.y-toast__eyebrow {
  margin-bottom: 2px;
  color: var(--_tone);
  font-size: 10.5px;
  font-weight: 650;
  line-height: 1.4;
  letter-spacing: 0.03em;
}

.y-toast__title {
  color: #ffffff;
  font-family: var(--font-ui);
  font-size: 13.5px;
  font-weight: 700;
  line-height: 1.45;
}

.y-toast__message {
  margin-top: 2px;
  color: rgba(255, 255, 255, 0.76);
  font-size: 12px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}

.y-toast__close {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  padding: 0;
  color: rgba(255, 255, 255, 0.58);
  background: transparent;
  border: 0;
  border-radius: 50%;
  cursor: pointer;
  transition: color var(--dur-1) var(--ease-out), background-color var(--dur-1) var(--ease-out);
}

.y-toast__close span {
  font-size: 20px;
  font-weight: 300;
  line-height: 1;
  transform: translateY(-1px);
}

.y-toast__close:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.12);
}

.y-toast__close:focus-visible {
  outline-color: #ffffff;
  outline-offset: 1px;
}

.y-toast-enter-active,
.y-toast-leave-active {
  transition: opacity 220ms var(--ease-out), transform 220ms var(--ease-out);
}

.y-toast-move {
  transition: transform 220ms var(--ease-out);
}

.y-toast-enter-from {
  opacity: 0;
  transform: translateY(14px) scale(0.96);
}

.y-toast-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.96);
}

@media (max-width: 560px) {
  .toast-host {
    bottom: 12px;
    width: calc(100vw - 20px);
  }
}
</style>

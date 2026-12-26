<script>
let tooltipSequence = 0
</script>

<script setup>
import { ref } from 'vue'

defineOptions({ name: 'YTooltip' })

const props = defineProps({
  text: { type: String, default: '' },
  placement: {
    type: String,
    default: 'top',
    validator: (value) => ['top', 'bottom', 'left', 'right'].includes(value),
  },
  disabled: Boolean,
})

const uid = `y-tooltip-${++tooltipSequence}`
const visible = ref(false)

function show() {
  if (props.disabled || !props.text) return
  visible.value = true
}

function hide() {
  visible.value = false
}

function onKeydown(event) {
  if (event.key === 'Escape') {
    hide()
  }
}
</script>

<template>
  <span
    class="y-tooltip"
    :aria-describedby="visible && !disabled && text ? uid : undefined"
    @mouseenter="show"
    @mouseleave="hide"
    @focusin="show"
    @focusout="hide"
    @keydown="onKeydown"
  >
    <slot />
    <Transition name="y-tooltip">
      <span
        v-if="visible && !disabled && text"
        :id="uid"
        class="y-tooltip__bubble"
        :class="`is-${placement}`"
        role="tooltip"
      >
        {{ text }}
      </span>
    </Transition>
  </span>
</template>

<style scoped>
.y-tooltip {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.y-tooltip__bubble {
  position: absolute;
  z-index: 160;
  width: max-content;
  max-width: 240px;
  padding: 6px 10px;
  color: var(--bg);
  background: var(--text);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-md);
  font-size: 12px;
  font-weight: 550;
  line-height: 1.4;
  pointer-events: none;
  text-align: center;
  white-space: normal;
}

.y-tooltip__bubble::after {
  content: '';
  position: absolute;
  width: 7px;
  height: 7px;
  background: var(--text);
  transform: rotate(45deg);
}

.y-tooltip__bubble.is-top {
  bottom: calc(100% + 9px);
  left: 50%;
  transform: translateX(-50%);
}

.y-tooltip__bubble.is-top::after {
  bottom: -3px;
  left: calc(50% - 3.5px);
}

.y-tooltip__bubble.is-bottom {
  top: calc(100% + 9px);
  left: 50%;
  transform: translateX(-50%);
}

.y-tooltip__bubble.is-bottom::after {
  top: -3px;
  left: calc(50% - 3.5px);
}

.y-tooltip__bubble.is-left {
  top: 50%;
  right: calc(100% + 9px);
  transform: translateY(-50%);
}

.y-tooltip__bubble.is-left::after {
  top: calc(50% - 3.5px);
  right: -3px;
}

.y-tooltip__bubble.is-right {
  top: 50%;
  left: calc(100% + 9px);
  transform: translateY(-50%);
}

.y-tooltip__bubble.is-right::after {
  top: calc(50% - 3.5px);
  left: -3px;
}

.y-tooltip-enter-active,
.y-tooltip-leave-active {
  transition: opacity 140ms var(--ease-out), transform 140ms var(--ease-out);
}

.y-tooltip-enter-from.is-top,
.y-tooltip-leave-to.is-top {
  opacity: 0;
  transform: translateX(-50%) translateY(4px);
}

.y-tooltip-enter-from.is-bottom,
.y-tooltip-leave-to.is-bottom {
  opacity: 0;
  transform: translateX(-50%) translateY(-4px);
}

.y-tooltip-enter-from.is-left,
.y-tooltip-leave-to.is-left {
  opacity: 0;
  transform: translateY(-50%) translateX(4px);
}

.y-tooltip-enter-from.is-right,
.y-tooltip-leave-to.is-right {
  opacity: 0;
  transform: translateY(-50%) translateX(-4px);
}
</style>

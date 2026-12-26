<script>
let pinSequence = 0
</script>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'

defineOptions({ name: 'YPinInput' })

const uid = `y-pin-${++pinSequence}`
const model = defineModel({ type: String, default: '' })

const props = defineProps({
  length: { type: Number, default: 6 },
  mask: Boolean,
  label: { type: String, default: '' },
  hint: { type: String, default: '' },
  error: { type: String, default: '' },
  disabled: Boolean,
})

const emit = defineEmits(['complete', 'change'])

const inputRefs = ref([])
const shaking = ref(false)
let shakeTimer = null

const cellCount = computed(() => Math.max(2, Math.min(10, Math.floor(props.length))))

const cells = computed(() => {
  const str = String(model.value || '')
  return Array.from({ length: cellCount.value }, (_, i) => str[i] || '')
})

watch(
  () => props.error,
  (val, prev) => {
    if (val && val !== prev) {
      shaking.value = false
      nextTick(() => {
        shaking.value = true
        if (shakeTimer) clearTimeout(shakeTimer)
        shakeTimer = setTimeout(() => { shaking.value = false }, 420)
      })
    }
  },
)

function setInputRef(el, idx) {
  if (el) inputRefs.value[idx] = el
}

function focusIndex(idx) {
  const clamped = Math.max(0, Math.min(cellCount.value - 1, idx))
  inputRefs.value[clamped]?.focus()
  inputRefs.value[clamped]?.select?.()
}

function updateAt(chars) {
  const next = chars.slice(0, cellCount.value).join('')
  model.value = next
  emit('change', next)
  if (next.length === cellCount.value) {
    emit('complete', next)
  }
}

function onInput(event, index) {
  if (props.disabled) return
  const raw = event.target.value.replace(/\s+/g, '')
  const list = [...cells.value]

  if (!raw) {
    list[index] = ''
    updateAt(list)
    return
  }

  // Handle typing or multi-char paste directly into a cell
  const incoming = raw.slice(-1)
  if (raw.length > 1) {
    for (let i = 0; i < raw.length && index + i < cellCount.value; i += 1) {
      list[index + i] = raw[i]
    }
    updateAt(list)
    focusIndex(Math.min(index + raw.length, cellCount.value - 1))
    return
  }

  list[index] = incoming
  updateAt(list)
  if (index < cellCount.value - 1) {
    focusIndex(index + 1)
  }
}

function onKeydown(event, index) {
  if (props.disabled) return
  if (event.key === 'Backspace') {
    if (!cells.value[index] && index > 0) {
      event.preventDefault()
      const list = [...cells.value]
      list[index - 1] = ''
      updateAt(list)
      focusIndex(index - 1)
    }
  } else if (event.key === 'ArrowLeft' && index > 0) {
    event.preventDefault()
    focusIndex(index - 1)
  } else if (event.key === 'ArrowRight' && index < cellCount.value - 1) {
    event.preventDefault()
    focusIndex(index + 1)
  }
}

function onPaste(event, index) {
  if (props.disabled) return
  const text = (event.clipboardData?.getData('text') || '').replace(/\s+/g, '')
  if (!text) return
  event.preventDefault()
  const list = [...cells.value]
  for (let i = 0; i < text.length && index + i < cellCount.value; i += 1) {
    list[index + i] = text[i]
  }
  updateAt(list)
  focusIndex(Math.min(index + text.length, cellCount.value - 1))
}
</script>

<template>
  <div class="y-pin" :class="{ 'is-invalid': !!error, 'is-disabled': disabled }">
    <label v-if="label" :for="`${uid}-0`" class="y-pin__label">{{ label }}</label>

    <div class="y-pin__row" :class="{ 'is-shaking': shaking }" role="group" :aria-label="label || 'PIN input'">
      <input
        v-for="(val, idx) in cells"
        :id="`${uid}-${idx}`"
        :key="idx"
        :ref="(el) => setInputRef(el, idx)"
        class="y-pin__cell"
        :class="{ 'is-filled': !!val }"
        :type="mask ? 'password' : 'text'"
        inputmode="text"
        autocomplete="one-time-code"
        maxlength="1"
        :value="val"
        :disabled="disabled"
        :aria-label="`Digit ${idx + 1}`"
        :aria-invalid="error ? 'true' : undefined"
        @input="onInput($event, idx)"
        @keydown="onKeydown($event, idx)"
        @paste="onPaste($event, idx)"
        @focus="$event.target.select()"
      />
    </div>

    <p v-if="error" class="y-pin__note y-pin__note--error" role="alert">{{ error }}</p>
    <p v-else-if="hint" class="y-pin__note">{{ hint }}</p>
  </div>
</template>

<style scoped>
.y-pin {
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}

.y-pin__label {
  width: fit-content;
  padding-left: 2px;
  color: var(--text-2);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
}

.y-pin__row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.y-pin__row.is-shaking {
  animation: y-shake 360ms var(--ease-out);
}

.y-pin__cell {
  width: 44px;
  height: 48px;
  padding: 0;
  color: var(--text);
  background: var(--surface-2);
  border: 1.5px solid transparent;
  border-radius: var(--radius-md);
  outline: none;
  font-family: var(--font-mono);
  font-size: 18px;
  font-weight: 750;
  text-align: center;
  transition:
    background-color 150ms var(--ease-out),
    border-color 150ms var(--ease-out),
    box-shadow 150ms var(--ease-out),
    transform 120ms var(--ease-out);
}

.y-pin__cell:hover:not(:disabled) {
  background: var(--surface-3);
}

.y-pin__cell.is-filled {
  background: var(--surface);
  border-color: var(--border-strong);
}

.y-pin__cell:focus {
  background: var(--surface);
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
  transform: translateY(-1px);
}

.y-pin.is-invalid .y-pin__cell {
  background: var(--red-soft);
  border-color: var(--red);
}

.y-pin.is-invalid .y-pin__cell:focus {
  background: var(--surface);
  box-shadow: 0 0 0 3px var(--red-soft);
}

.y-pin.is-disabled {
  opacity: 0.5;
}

.y-pin__cell:disabled {
  cursor: not-allowed;
}

.y-pin__note {
  padding-left: 2px;
  color: var(--text-3);
  font-size: 11px;
  line-height: 1.5;
}

.y-pin__note--error {
  color: var(--red);
  font-weight: 600;
}
</style>

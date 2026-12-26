<script>
let fileDropSequence = 0
</script>

<script setup>
import { ref } from 'vue'

defineOptions({ name: 'YFileDrop' })

const uid = `y-file-drop-${++fileDropSequence}`
const model = defineModel({ type: Array, default: () => [] })

const props = defineProps({
  accept: { type: String, default: '' },
  multiple: { type: Boolean, default: true },
  maxSize: { type: Number, default: 0 }, // MB, 0 means unlimited
  label: { type: String, default: 'Click or drop files here' },
  hint: { type: String, default: '' },
  disabled: Boolean,
})

const emit = defineEmits(['change', 'reject'])

const inputRef = ref(null)
const dragOver = ref(false)

function formatSize(bytes) {
  if (!Number.isFinite(bytes) || bytes < 1024) return `${bytes || 0} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function addFiles(fileList) {
  if (props.disabled) return
  const incoming = Array.from(fileList || [])
  if (!incoming.length) return

  const accepted = []
  const maxBytes = props.maxSize > 0 ? props.maxSize * 1024 * 1024 : 0

  for (const file of incoming) {
    if (maxBytes && file.size > maxBytes) {
      emit('reject', { file, reason: 'size', maxSize: props.maxSize })
      continue
    }
    accepted.push(file)
  }

  if (!accepted.length) return
  const next = props.multiple ? [...model.value, ...accepted] : [accepted[0]]
  model.value = next
  emit('change', next)
}

function openPicker() {
  if (props.disabled) return
  inputRef.value?.click()
}

function onFileChange(event) {
  addFiles(event.target.files)
  event.target.value = ''
}

function onDragEnter() {
  if (props.disabled) return
  dragOver.value = true
}

function onDragLeave(event) {
  if (!event.currentTarget.contains(event.relatedTarget)) {
    dragOver.value = false
  }
}

function onDrop(event) {
  dragOver.value = false
  if (props.disabled) return
  addFiles(event.dataTransfer?.files)
}

function removeAt(index) {
  if (props.disabled) return
  const next = [...model.value]
  next.splice(index, 1)
  model.value = next
  emit('change', next)
}
</script>

<template>
  <div class="y-file-drop" :class="{ 'is-disabled': disabled }">
    <input
      :id="uid"
      ref="inputRef"
      class="y-file-drop__native"
      type="file"
      :accept="accept"
      :multiple="multiple"
      :disabled="disabled"
      @change="onFileChange"
    />

    <button
      type="button"
      class="y-file-drop__zone"
      :class="{ 'is-over': dragOver }"
      :disabled="disabled"
      @click="openPicker"
      @dragenter.prevent="onDragEnter"
      @dragover.prevent="onDragEnter"
      @dragleave="onDragLeave"
      @drop.prevent="onDrop"
    >
      <span class="y-file-drop__title">{{ label }}</span>
      <span v-if="hint" class="y-file-drop__hint">{{ hint }}</span>
    </button>

    <TransitionGroup v-if="model.length" name="y-file" tag="ul" class="y-file-drop__list">
      <li
        v-for="(file, idx) in model"
        :key="`${file.name}-${file.size}-${idx}`"
        class="y-file-drop__item"
      >
        <div class="y-file-drop__meta">
          <span class="y-file-drop__name">{{ file.name }}</span>
          <span class="y-file-drop__size">{{ formatSize(file.size) }}</span>
        </div>
        <button
          type="button"
          class="y-file-drop__remove"
          :disabled="disabled"
          aria-label="Remove file"
          @click="removeAt(idx)"
        >
          ×
        </button>
      </li>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.y-file-drop {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  min-width: 0;
}

.y-file-drop__native {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
}

.y-file-drop__zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 100%;
  min-height: 112px;
  padding: 20px 18px;
  color: var(--text-2);
  background: var(--surface-2);
  border: 1.5px dashed var(--border-strong);
  border-radius: var(--radius-lg);
  cursor: pointer;
  font-family: var(--font-ui);
  text-align: center;
  transition:
    background-color 180ms var(--ease-out),
    border-color 180ms var(--ease-out),
    color 180ms var(--ease-out),
    transform 120ms var(--ease-out);
}

.y-file-drop__zone:hover:not(:disabled) {
  border-color: var(--accent);
  background: var(--accent-soft);
}

.y-file-drop__zone.is-over {
  color: var(--accent-ink);
  background: var(--accent-soft);
  border-style: solid;
  border-color: var(--accent);
  transform: scale(0.99);
}

.y-file-drop__title {
  color: var(--text);
  font-size: 13.5px;
  font-weight: 680;
}

.y-file-drop__hint {
  color: var(--text-3);
  font-size: 12px;
}

.y-file-drop__list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.y-file-drop__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 10px 8px 12px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
}

.y-file-drop__meta {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}

.y-file-drop__name {
  overflow: hidden;
  color: var(--text);
  font-size: 12.5px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.y-file-drop__size {
  flex: none;
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}

.y-file-drop__remove {
  display: grid;
  flex: none;
  place-items: center;
  width: 22px;
  height: 22px;
  padding: 0;
  color: var(--text-3);
  background: transparent;
  border: 0;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
  transition: background-color 140ms var(--ease-out), color 140ms var(--ease-out);
}

.y-file-drop__remove:hover:not(:disabled) {
  color: var(--red);
  background: var(--red-soft);
}

.y-file-drop.is-disabled {
  opacity: 0.5;
}

.y-file-drop__zone:disabled,
.y-file-drop__remove:disabled {
  cursor: not-allowed;
}

.y-file-enter-active,
.y-file-leave-active {
  transition: opacity 180ms var(--ease-out), transform 180ms var(--ease-out);
}

.y-file-enter-from,
.y-file-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(0.98);
}
</style>

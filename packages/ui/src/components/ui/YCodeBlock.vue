<script setup>
import { computed, ref } from 'vue'

defineOptions({ name: 'YCodeBlock' })

const props = defineProps({
  code: { type: String, default: '' },
  filename: { type: String, default: '' },
  language: { type: String, default: '' },
  showLineNumbers: Boolean,
  copyable: { type: Boolean, default: true },
})

const copied = ref(false)
let timer = null

const lines = computed(() => props.code.replace(/\n$/, '').split('\n'))

async function copyCode() {
  if (typeof navigator === 'undefined' || !props.code) return
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => { copied.value = false }, 1600)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div class="y-codeblock">
    <div v-if="filename || language || copyable" class="y-codeblock__head">
      <span class="y-codeblock__meta">{{ filename || language }}</span>
      <button v-if="copyable" type="button" class="y-codeblock__copy" @click="copyCode">
        {{ copied ? 'Copied' : 'Copy' }}
      </button>
    </div>

    <pre class="y-codeblock__pre"><code v-if="!showLineNumbers">{{ code }}</code><code v-else class="y-codeblock__lines"><span v-for="(line, i) in lines" :key="i" class="y-codeblock__line"><span class="y-codeblock__num">{{ i + 1 }}</span><span class="y-codeblock__text">{{ line }}</span></span></code></pre>
  </div>
</template>

<style scoped>
.y-codeblock {
  overflow: hidden;
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}

.y-codeblock__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 12px 8px 14px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

.y-codeblock__meta {
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
}

.y-codeblock__copy {
  padding: 3px 9px;
  color: var(--text-2);
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 7px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 11.5px;
  font-weight: 600;
  transition: color 140ms var(--ease-out), border-color 140ms var(--ease-out);
}

.y-codeblock__copy:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.y-codeblock__pre {
  margin: 0;
  padding: 14px 16px;
  overflow-x: auto;
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 12.5px;
  line-height: 1.65;
}

.y-codeblock__pre code {
  padding: 0;
  color: inherit;
  background: transparent;
}

.y-codeblock__lines {
  display: flex;
  flex-direction: column;
}

.y-codeblock__line {
  display: grid;
  grid-template-columns: 2.2em minmax(0, 1fr);
  gap: 12px;
}

.y-codeblock__num {
  color: var(--text-3);
  text-align: right;
  user-select: none;
  font-variant-numeric: tabular-nums;
}
</style>

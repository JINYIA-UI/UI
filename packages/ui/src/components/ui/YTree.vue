<script setup>
import { computed, ref, watch } from 'vue'

defineOptions({ name: 'YTree' })

const props = defineProps({
  modelValue: { type: [String, Number], default: '' },
  nodes: { type: Array, default: () => [] },
  defaultExpandedIds: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:modelValue', 'select'])

const expanded = ref(new Set(props.defaultExpandedIds))

watch(
  () => props.defaultExpandedIds,
  (ids) => {
    expanded.value = new Set(ids || [])
  },
)

const visibleRows = computed(() => {
  const out = []
  function walk(list, depth) {
    for (const node of list || []) {
      const hasChildren = Array.isArray(node.children) && node.children.length > 0
      const isOpen = hasChildren && expanded.value.has(node.id)
      out.push({ node, depth, hasChildren, isOpen })
      if (isOpen) {
        walk(node.children, depth + 1)
      }
    }
  }
  walk(props.nodes, 0)
  return out
})

function toggleExpand(node, e) {
  e.stopPropagation()
  if (!Array.isArray(node.children) || !node.children.length) return
  const next = new Set(expanded.value)
  if (next.has(node.id)) next.delete(node.id)
  else next.add(node.id)
  expanded.value = next
}

function selectNode(row) {
  if (row.node.disabled) return
  emit('update:modelValue', row.node.id)
  emit('select', row.node)
  if (row.hasChildren && !row.isOpen) {
    const next = new Set(expanded.value)
    next.add(row.node.id)
    expanded.value = next
  }
}
</script>

<template>
  <div class="y-tree" role="tree">
    <div
      v-for="row in visibleRows"
      :key="row.node.id"
      role="treeitem"
      :aria-expanded="row.hasChildren ? row.isOpen : undefined"
      :aria-selected="row.node.id === modelValue"
      class="y-tree__row"
      :class="{
        'is-active': row.node.id === modelValue,
        'is-disabled': row.node.disabled,
      }"
      :style="{ paddingLeft: `${10 + row.depth * 18}px` }"
      @click="selectNode(row)"
    >
      <button
        v-if="row.hasChildren"
        type="button"
        class="y-tree__toggle"
        :class="{ 'is-open': row.isOpen }"
        :aria-label="row.isOpen ? '收起' : '展开'"
        @click="toggleExpand(row.node, $event)"
      >
        <span class="y-tree__caret" aria-hidden="true"></span>
      </button>
      <span v-else class="y-tree__spacer" aria-hidden="true"></span>

      <span class="y-tree__label">{{ row.node.label }}</span>
      <span v-if="row.node.note" class="y-tree__note">{{ row.node.note }}</span>
    </div>

    <p v-if="!visibleRows.length" class="y-tree__empty">暂无节点</p>
  </div>
</template>

<style scoped>
.y-tree {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}

.y-tree__row {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 34px;
  padding: 4px 10px;
  color: var(--text-2);
  border-radius: 9px;
  cursor: pointer;
  font-size: 13.5px;
  user-select: none;
  transition: background-color 120ms var(--ease-out), color 120ms var(--ease-out);
}

.y-tree__row:hover:not(.is-disabled) {
  color: var(--text);
  background: var(--surface-2);
}

.y-tree__row.is-active {
  color: var(--accent);
  background: var(--accent-soft);
  font-weight: 650;
}

.y-tree__row.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.y-tree__toggle {
  display: grid;
  flex: none;
  place-items: center;
  width: 20px;
  height: 20px;
  padding: 0;
  color: var(--text-3);
  background: transparent;
  border: 0;
  border-radius: 5px;
  cursor: pointer;
}

.y-tree__toggle:hover {
  color: var(--text);
  background: rgba(0, 0, 0, 0.05);
}

.y-tree__caret {
  width: 0;
  height: 0;
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
  border-left: 5px solid currentColor;
  transition: transform 140ms var(--ease-out);
}

.y-tree__toggle.is-open .y-tree__caret {
  transform: rotate(90deg);
}

.y-tree__spacer {
  flex: none;
  width: 20px;
}

.y-tree__label {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.y-tree__note {
  flex: none;
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 11px;
}

.y-tree__empty {
  margin: 0;
  padding: 16px;
  color: var(--text-3);
  font-size: 13px;
  text-align: center;
}
</style>

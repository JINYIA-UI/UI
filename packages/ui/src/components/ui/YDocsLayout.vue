<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

defineOptions({ name: 'YDocsLayout' })

const props = defineProps({
  sidebar: { type: Array, default: () => [] },
  toc: { type: Array, default: () => [] },
  activeTocId: { type: String, default: '' },
  prev: { type: Object, default: null },
  next: { type: Object, default: null },
  filterable: Boolean,
  filterPlaceholder: { type: String, default: 'Filter...' },
  tocTitle: { type: String, default: 'On this page' },
  contained: Boolean,
})

const emit = defineEmits(['navigate', 'toc-click', 'update:activeTocId'])

const filter = ref('')
const trackedTocId = ref('')
let spyRaf = 0

const resolvedTocId = computed(
  () => props.activeTocId || trackedTocId.value || props.toc[0]?.id || '',
)

function updateActiveToc() {
  spyRaf = 0
  if (props.contained || typeof window === 'undefined' || !props.toc.length) return
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
    const lastId = props.toc[props.toc.length - 1].id
    trackedTocId.value = lastId
    emit('update:activeTocId', lastId)
    return
  }
  let currentId = props.toc[0].id
  for (const item of props.toc) {
    const el = document.getElementById(item.id)
    if (el && el.getBoundingClientRect().top <= 128) {
      currentId = item.id
    }
  }
  if (currentId !== trackedTocId.value) {
    trackedTocId.value = currentId
    emit('update:activeTocId', currentId)
  }
}

function onScrollSpy() {
  if (spyRaf) return
  spyRaf = window.requestAnimationFrame(updateActiveToc)
}

onMounted(() => {
  if (!props.contained && typeof window !== 'undefined') {
    updateActiveToc()
    window.addEventListener('scroll', onScrollSpy, { passive: true })
    window.addEventListener('resize', onScrollSpy, { passive: true })
  }
})

watch(
  () => props.toc,
  () => {
    if (!props.contained && typeof window !== 'undefined') {
      trackedTocId.value = props.toc[0]?.id || ''
      window.requestAnimationFrame(updateActiveToc)
    }
  },
)

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    if (spyRaf) window.cancelAnimationFrame(spyRaf)
    window.removeEventListener('scroll', onScrollSpy)
    window.removeEventListener('resize', onScrollSpy)
  }
})

const filteredSidebar = computed(() => {
  const kw = filter.value.trim().toLowerCase()
  if (!kw) return props.sidebar
  return props.sidebar
    .map((group) => ({
      ...group,
      items: (group.items || []).filter((item) =>
        String(item.label || '').toLowerCase().includes(kw),
      ),
    }))
    .filter((group) => group.items.length > 0)
})

function onNavigate(item, event) {
  emit('navigate', item, event)
  if (!item?.href) {
    event?.preventDefault?.()
  }
}

function onTocClick(id) {
  trackedTocId.value = id
  emit('update:activeTocId', id)
  emit('toc-click', id)
  if (typeof document !== 'undefined') {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<template>
  <div class="y-docs-layout" :class="{ 'is-contained': contained }">
    <aside class="y-docs-layout__sidebar" aria-label="Documentation sidebar">
      <slot name="sidebar-top" />
      <input
        v-if="filterable"
        v-model="filter"
        type="search"
        class="y-docs-layout__filter"
        :placeholder="filterPlaceholder"
        aria-label="Filter navigation"
      />
      <nav class="y-docs-layout__nav">
        <div
          v-for="(group, gIdx) in filteredSidebar"
          :key="group.title ?? gIdx"
          class="y-docs-layout__group"
        >
          <p v-if="group.title" class="y-docs-layout__group-title">{{ group.title }}</p>
          <template v-for="(item, iIdx) in (group.items || [])" :key="item.label ?? iIdx">
            <a
              v-if="item.href"
              :href="item.href"
              class="y-docs-layout__link"
              :class="{ 'is-active': item.active }"
              @click="onNavigate(item, $event)"
            >
              <span>{{ item.label }}</span>
              <small v-if="item.badge">{{ item.badge }}</small>
            </a>
            <button
              v-else
              type="button"
              class="y-docs-layout__link"
              :class="{ 'is-active': item.active }"
              @click="onNavigate(item, $event)"
            >
              <span>{{ item.label }}</span>
              <small v-if="item.badge">{{ item.badge }}</small>
            </button>
          </template>
        </div>
      </nav>
    </aside>

    <article class="y-docs-layout__content">
      <header v-if="$slots.header" class="y-docs-layout__header">
        <slot name="header" />
      </header>

      <div class="y-docs-layout__body">
        <slot />
      </div>

      <nav v-if="prev || next" class="y-docs-layout__pager" aria-label="Page pagination">
        <a
          v-if="prev && prev.href"
          :href="prev.href"
          class="y-docs-layout__pager-card"
          @click="onNavigate(prev, $event)"
        >
          <span>← Previous</span>
          <strong>{{ prev.label }}</strong>
        </a>
        <button
          v-else-if="prev"
          type="button"
          class="y-docs-layout__pager-card"
          @click="onNavigate(prev, $event)"
        >
          <span>← Previous</span>
          <strong>{{ prev.label }}</strong>
        </button>
        <div v-else></div>

        <a
          v-if="next && next.href"
          :href="next.href"
          class="y-docs-layout__pager-card is-next"
          @click="onNavigate(next, $event)"
        >
          <span>Next →</span>
          <strong>{{ next.label }}</strong>
        </a>
        <button
          v-else-if="next"
          type="button"
          class="y-docs-layout__pager-card is-next"
          @click="onNavigate(next, $event)"
        >
          <span>Next →</span>
          <strong>{{ next.label }}</strong>
        </button>
      </nav>

      <footer v-if="$slots.footer" class="y-docs-layout__footer">
        <slot name="footer" />
      </footer>
    </article>

    <aside v-if="toc.length || $slots['toc-extra']" class="y-docs-layout__toc" :aria-label="tocTitle">
      <p v-if="toc.length" class="y-docs-layout__toc-title">{{ tocTitle }}</p>
      <ul v-if="toc.length" class="y-docs-layout__toc-list">
        <li
          v-for="item in toc"
          :key="item.id"
          :class="{ 'is-sub': item.level && item.level >= 3 }"
        >
          <button
            type="button"
            :class="{ 'is-active': resolvedTocId === item.id }"
            @click="onTocClick(item.id)"
          >
            {{ item.text }}
          </button>
        </li>
      </ul>
      <slot name="toc-extra" />
    </aside>
  </div>
</template>

<style scoped>
.y-docs-layout {
  display: grid;
  grid-template-columns: 232px minmax(0, 1fr) 196px;
  gap: 32px;
  align-items: start;
  width: 100%;
  max-width: var(--container-max, 1280px);
  margin: 0 auto;
  padding: 26px var(--gutter, 24px) 40px;
}

.y-docs-layout.is-contained {
  grid-template-columns: 180px minmax(0, 1fr) 140px;
  gap: 20px;
  padding: 18px;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}

.y-docs-layout__sidebar {
  position: sticky;
  top: calc(var(--header-h, 64px) + 20px);
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-height: calc(100dvh - var(--header-h, 64px) - 40px);
  overflow-y: auto;
  padding-right: 16px;
  border-right: 1px solid var(--border);
}

.y-docs-layout.is-contained .y-docs-layout__sidebar,
.y-docs-layout.is-contained .y-docs-layout__toc {
  position: static;
  max-height: none;
}

.y-docs-layout__filter {
  width: 100%;
  height: 36px;
  padding: 0 12px;
  color: var(--text);
  background: var(--surface-2);
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  outline: none;
  font-family: var(--font-ui);
  font-size: 12.5px;
  transition: background-color 140ms var(--ease-out), border-color 140ms var(--ease-out), box-shadow 140ms var(--ease-out);
}

.y-docs-layout__filter:focus {
  background: var(--surface);
  border-color: var(--accent);
  box-shadow: 0 0 0 2px var(--accent-soft);
}

.y-docs-layout__nav {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.y-docs-layout__group {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.y-docs-layout__group-title {
  margin: 0 0 4px;
  padding: 0 10px;
  color: var(--text-3);
  font-size: 11px;
  font-weight: 700;
}

.y-docs-layout__link {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 7px 10px 7px 12px;
  color: var(--text-2);
  background: transparent;
  border: 0;
  border-radius: 9px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 13px;
  font-weight: 550;
  text-align: left;
  text-decoration: none;
  transition: color 140ms var(--ease-out), background-color 140ms var(--ease-out);
}

.y-docs-layout__link:hover {
  color: var(--text);
  background: var(--surface-2);
}

.y-docs-layout__link.is-active {
  color: var(--accent);
  background: var(--accent-soft);
  font-weight: 680;
}

.y-docs-layout__link.is-active::before {
  content: '';
  position: absolute;
  top: 7px;
  bottom: 7px;
  left: 0;
  width: 2.5px;
  background: var(--accent);
  border-radius: 2px;
}

.y-docs-layout__link small {
  color: var(--text-3);
  font-size: 11px;
}

.y-docs-layout__content {
  display: flex;
  flex-direction: column;
  gap: 22px;
  min-width: 0;
}

.y-docs-layout__header {
  padding-bottom: 18px;
  border-bottom: 1px solid var(--border);
}

.y-docs-layout__body {
  min-width: 0;
  color: var(--text-2);
  font-size: 14px;
  line-height: 1.7;
}

.y-docs-layout__pager {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 12px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
}

.y-docs-layout__pager-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 18px;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  cursor: pointer;
  font-family: var(--font-ui);
  text-align: left;
  text-decoration: none;
  transition: border-color 140ms var(--ease-out), box-shadow 140ms var(--ease-out);
}

.y-docs-layout__pager-card:hover {
  border-color: var(--accent);
  box-shadow: var(--shadow-sm);
}

.y-docs-layout__pager-card span {
  color: var(--text-3);
  font-size: 11.5px;
}

.y-docs-layout__pager-card strong {
  color: var(--text);
  font-size: 13.5px;
  font-weight: 700;
}

.y-docs-layout__pager-card.is-next {
  text-align: right;
}

.y-docs-layout__toc {
  position: sticky;
  top: calc(var(--header-h, 64px) + 20px);
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-left: 16px;
  border-left: 1px solid var(--border);
}

.y-docs-layout__toc-title {
  margin: 0;
  color: var(--text);
  font-size: 12px;
  font-weight: 720;
}

.y-docs-layout__toc-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.y-docs-layout__toc-list .is-sub {
  padding-left: 10px;
}

.y-docs-layout__toc-list button {
  position: relative;
  width: 100%;
  padding: 4px 0 4px 12px;
  color: var(--text-3);
  background: transparent;
  border: 0;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 12.5px;
  line-height: 1.4;
  text-align: left;
  transition: color 140ms var(--ease-out);
}

.y-docs-layout__toc-list button:hover,
.y-docs-layout__toc-list button.is-active {
  color: var(--accent);
}

.y-docs-layout__toc-list button.is-active {
  font-weight: 680;
}

.y-docs-layout__toc-list button.is-active::before {
  content: '';
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: -17px;
  width: 2px;
  background: var(--accent);
  border-radius: 2px;
}

@media (max-width: 1120px) {
  .y-docs-layout:not(.is-contained) {
    grid-template-columns: 210px minmax(0, 1fr);
  }

  .y-docs-layout:not(.is-contained) .y-docs-layout__toc {
    display: none;
  }
}

@media (max-width: 760px) {
  .y-docs-layout,
  .y-docs-layout.is-contained {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .y-docs-layout__sidebar {
    position: static;
    max-height: none;
    padding: 12px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
  }

  .y-docs-layout__pager {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>

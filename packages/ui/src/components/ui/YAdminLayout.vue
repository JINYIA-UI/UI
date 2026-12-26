<script setup>
import { ref } from 'vue'
import YDrawer from './YDrawer.vue'

defineOptions({ name: 'YAdminLayout' })

const collapsed = defineModel('collapsed', { type: Boolean, default: false })

const props = defineProps({
  brand: { type: String, default: 'JINYIA Admin' },
  title: { type: String, default: '' },
  navGroups: { type: Array, default: () => [] },
  contained: Boolean,
})

const emit = defineEmits(['select'])
const mobileOpen = ref(false)

function toggleCollapse() {
  collapsed.value = !collapsed.value
}

function onSelect(item, event) {
  emit('select', item, event)
  if (!item?.href) {
    event?.preventDefault?.()
  }
  mobileOpen.value = false
}
</script>

<template>
  <div
    class="y-admin"
    :class="{ 'is-collapsed': collapsed, 'is-contained': contained }"
  >
    <aside class="y-admin__rail" aria-label="Admin navigation">
      <div class="y-admin__brand">
        <slot name="brand">
          <span class="y-admin__brand-mark">{{ brand.slice(0, 1) }}</span>
          <strong v-if="!collapsed" class="y-admin__brand-text">{{ brand }}</strong>
        </slot>
      </div>

      <nav class="y-admin__nav">
        <div
          v-for="(group, gIdx) in navGroups"
          :key="group.title ?? gIdx"
          class="y-admin__group"
        >
          <p v-if="group.title && !collapsed" class="y-admin__group-title">{{ group.title }}</p>
          <template v-for="(item, iIdx) in (group.items || [])" :key="item.key ?? item.label ?? iIdx">
            <a
              v-if="item.href"
              :href="item.href"
              class="y-admin__item"
              :class="{ 'is-active': item.active }"
              :title="collapsed ? item.label : undefined"
              @click="onSelect(item, $event)"
            >
              <span class="y-admin__item-badge-dot">{{ item.label.slice(0, 1) }}</span>
              <span v-if="!collapsed" class="y-admin__item-label">{{ item.label }}</span>
              <small v-if="!collapsed && item.badge" class="y-admin__item-badge">{{ item.badge }}</small>
            </a>
            <button
              v-else
              type="button"
              class="y-admin__item"
              :class="{ 'is-active': item.active }"
              :title="collapsed ? item.label : undefined"
              @click="onSelect(item, $event)"
            >
              <span class="y-admin__item-badge-dot">{{ item.label.slice(0, 1) }}</span>
              <span v-if="!collapsed" class="y-admin__item-label">{{ item.label }}</span>
              <small v-if="!collapsed && item.badge" class="y-admin__item-badge">{{ item.badge }}</small>
            </button>
          </template>
        </div>
      </nav>

      <div v-if="$slots['sidebar-footer'] && !collapsed" class="y-admin__rail-foot">
        <slot name="sidebar-footer" />
      </div>
    </aside>

    <div class="y-admin__workspace">
      <header class="y-admin__header">
        <div class="y-admin__header-left">
          <button
            type="button"
            class="y-admin__icon-btn y-admin__collapse-btn"
            :aria-label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
            @click="toggleCollapse"
          >
            {{ collapsed ? '»' : '«' }}
          </button>
          <button
            v-if="!contained"
            type="button"
            class="y-admin__icon-btn y-admin__mobile-btn"
            aria-label="Open navigation"
            @click="mobileOpen = true"
          >
            Menu
          </button>
          <h1 v-if="title" class="y-admin__title">{{ title }}</h1>
          <slot name="header-left" />
        </div>

        <div class="y-admin__header-right">
          <slot name="header-right" />
        </div>
      </header>

      <main class="y-admin__main">
        <slot />
      </main>
    </div>

    <YDrawer
      v-if="!contained"
      v-model="mobileOpen"
      :title="brand"
      side="left"
      size="sm"
    >
      <div class="y-admin__nav">
        <div
          v-for="(group, gIdx) in navGroups"
          :key="group.title ?? gIdx"
          class="y-admin__group"
        >
          <p v-if="group.title" class="y-admin__group-title">{{ group.title }}</p>
          <button
            v-for="(item, iIdx) in (group.items || [])"
            :key="item.key ?? item.label ?? iIdx"
            type="button"
            class="y-admin__item"
            :class="{ 'is-active': item.active }"
            @click="onSelect(item, $event)"
          >
            <span class="y-admin__item-label">{{ item.label }}</span>
            <small v-if="item.badge" class="y-admin__item-badge">{{ item.badge }}</small>
          </button>
        </div>
      </div>
    </YDrawer>
  </div>
</template>

<style scoped>
.y-admin {
  display: grid;
  grid-template-columns: 232px minmax(0, 1fr);
  min-height: 100vh;
  color: var(--text);
  background: var(--bg-2);
  transition: grid-template-columns 200ms var(--ease-out);
}

.y-admin.is-collapsed {
  grid-template-columns: 68px minmax(0, 1fr);
}

.y-admin.is-contained {
  min-height: 340px;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.y-admin__rail {
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: var(--surface);
  border-right: 1px solid var(--border);
}

.y-admin__brand {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 58px;
  padding: 0 16px;
  border-bottom: 1px solid var(--hairline);
}

.y-admin.is-collapsed .y-admin__brand {
  justify-content: center;
  padding: 0;
}

.y-admin__brand-mark {
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  color: var(--button-primary-text);
  background: var(--accent);
  border-radius: 8px;
  font-size: 13px;
  font-weight: 800;
}

.y-admin__brand-text {
  overflow: hidden;
  color: var(--text);
  font-size: 14.5px;
  font-weight: 760;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.y-admin__nav {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 14px 10px;
  overflow-y: auto;
}

.y-admin__group {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.y-admin__group-title {
  margin: 0 0 3px;
  padding: 0 10px;
  color: var(--text-3);
  font-size: 11px;
  font-weight: 700;
}

.y-admin__item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 36px;
  padding: 0 10px;
  color: var(--text-2);
  background: transparent;
  border: 0;
  border-radius: 10px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 13px;
  font-weight: 550;
  text-align: left;
  text-decoration: none;
  transition: color 140ms var(--ease-out), background-color 140ms var(--ease-out);
}

.y-admin.is-collapsed .y-admin__item {
  justify-content: center;
  padding: 0;
}

.y-admin__item:hover {
  color: var(--text);
  background: var(--surface-2);
}

.y-admin__item.is-active {
  color: var(--accent);
  background: var(--accent-soft);
  font-weight: 680;
}

.y-admin__item-badge-dot {
  display: grid;
  flex: none;
  place-items: center;
  width: 22px;
  height: 22px;
  color: var(--text-3);
  background: var(--surface-2);
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
}

.y-admin__item.is-active .y-admin__item-badge-dot {
  color: var(--button-primary-text);
  background: var(--accent);
}

.y-admin__item-label {
  flex: 1 1 auto;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.y-admin__item-badge {
  padding: 1px 6px;
  color: var(--accent-ink);
  background: var(--accent-soft);
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 10.5px;
}

.y-admin__rail-foot {
  padding: 12px 14px;
  color: var(--text-3);
  border-top: 1px solid var(--hairline);
  font-size: 12px;
}

.y-admin__workspace {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.y-admin__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 58px;
  padding: 0 20px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

.y-admin__header-left,
.y-admin__header-right {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.y-admin__icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  min-width: 32px;
  padding: 0 10px;
  color: var(--text-2);
  background: var(--surface-2);
  border: 0;
  border-radius: 8px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 13px;
  font-weight: 700;
  transition: color 140ms var(--ease-out), background-color 140ms var(--ease-out);
}

.y-admin__icon-btn:hover {
  color: var(--accent);
  background: var(--accent-soft);
}

.y-admin__mobile-btn {
  display: none;
  font-size: 12px;
  font-weight: 600;
}

.y-admin__title {
  overflow: hidden;
  color: var(--text);
  font-size: 15px;
  font-weight: 740;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.y-admin__main {
  flex: 1 1 auto;
  min-width: 0;
  padding: 20px;
}

@media (max-width: 760px) {
  .y-admin:not(.is-contained),
  .y-admin:not(.is-contained).is-collapsed {
    grid-template-columns: minmax(0, 1fr);
  }

  .y-admin:not(.is-contained) .y-admin__rail,
  .y-admin:not(.is-contained) .y-admin__collapse-btn {
    display: none;
  }

  .y-admin:not(.is-contained) .y-admin__mobile-btn {
    display: inline-flex;
  }
}
</style>

<script setup>
import { onMounted, ref } from 'vue'
import { useAppearance } from '../../composables/useAppearance'
import YDrawer from './YDrawer.vue'

defineOptions({ name: 'YAppShell' })

const props = defineProps({
  brand: { type: String, default: 'JINYIA UI' },
  logo: { type: String, default: '' },
  nav: { type: Array, default: () => [] },
  sidebar: { type: Array, default: () => [] },
  showThemeToggle: { type: Boolean, default: true },
  maxWidth: { type: String, default: '1280px' },
  fullBleedBody: Boolean,
  contained: Boolean,
})

const emit = defineEmits(['navigate'])
const { theme, toggleTheme } = useAppearance()
const mobileOpen = ref(false)
const mounted = ref(false)

onMounted(() => {
  mounted.value = true
})

function onItemClick(item, event) {
  emit('navigate', item, event)
  if (!item?.href) {
    event?.preventDefault?.()
  }
  mobileOpen.value = false
}

function hasSidebarSlot(slots) {
  return Boolean(props.sidebar.length || slots.sidebar)
}
</script>

<template>
  <div
    class="y-app-shell"
    :class="{ 'is-contained': contained }"
    :style="{ '--y-shell-max': maxWidth }"
  >
    <header class="y-app-shell__header">
      <div class="y-app-shell__header-inner">
        <div class="y-app-shell__brand-wrap">
          <slot name="brand">
            <a class="y-app-shell__brand" href="#/" @click="onItemClick({ label: brand, to: '/' }, $event)">
              <img v-if="logo" :src="logo" alt="" class="y-app-shell__logo" width="24" height="24" />
              <span>{{ brand }}</span>
            </a>
          </slot>
        </div>

        <nav v-if="nav.length || $slots.nav" class="y-app-shell__nav" aria-label="Main navigation">
          <slot name="nav">
            <template v-for="(item, idx) in nav" :key="item.label ?? idx">
              <a
                v-if="item.href"
                :href="item.href"
                class="y-app-shell__nav-link"
                :class="{ 'is-active': item.active }"
                @click="onItemClick(item, $event)"
              >
                {{ item.label }}
              </a>
              <button
                v-else
                type="button"
                class="y-app-shell__nav-link"
                :class="{ 'is-active': item.active }"
                @click="onItemClick(item, $event)"
              >
                {{ item.label }}
              </button>
            </template>
          </slot>
        </nav>

        <div class="y-app-shell__actions">
          <slot name="actions" />
          <button
            v-if="showThemeToggle"
            type="button"
            class="y-app-shell__btn"
            :aria-label="theme === 'paper' ? 'Switch to dark theme' : 'Switch to light theme'"
            @click="toggleTheme"
          >
            {{ theme === 'paper' ? 'Dark' : 'Light' }}
          </button>
          <button
            v-if="!contained && (nav.length || hasSidebarSlot($slots))"
            type="button"
            class="y-app-shell__btn y-app-shell__menu-btn"
            aria-label="Open menu"
            @click="mobileOpen = true"
          >
            Menu
          </button>
        </div>
      </div>
    </header>

    <div class="y-app-shell__body" :class="{ 'has-sidebar': hasSidebarSlot($slots), 'is-full-bleed': fullBleedBody }">
      <aside v-if="hasSidebarSlot($slots)" class="y-app-shell__sidebar">
        <slot name="sidebar">
          <div v-for="(group, gIdx) in sidebar" :key="group.title ?? gIdx" class="y-app-shell__group">
            <p v-if="group.title" class="y-app-shell__group-title">{{ group.title }}</p>
            <template v-for="(item, iIdx) in (group.items || [])" :key="item.label ?? iIdx">
              <a
                v-if="item.href"
                :href="item.href"
                class="y-app-shell__side-link"
                :class="{ 'is-active': item.active }"
                @click="onItemClick(item, $event)"
              >
                <span>{{ item.label }}</span>
                <small v-if="item.badge">{{ item.badge }}</small>
              </a>
              <button
                v-else
                type="button"
                class="y-app-shell__side-link"
                :class="{ 'is-active': item.active }"
                @click="onItemClick(item, $event)"
              >
                <span>{{ item.label }}</span>
                <small v-if="item.badge">{{ item.badge }}</small>
              </button>
            </template>
          </div>
        </slot>
      </aside>

      <main class="y-app-shell__main">
        <slot />
      </main>
    </div>

    <footer v-if="$slots.footer" class="y-app-shell__footer">
      <div class="y-app-shell__footer-inner">
        <slot name="footer" />
      </div>
    </footer>

    <YDrawer
      v-if="!contained && mounted"
      v-model="mobileOpen"
      :title="brand"
      side="left"
      size="sm"
    >
      <div class="y-app-shell__drawer-nav">
        <div v-if="nav.length" class="y-app-shell__group">
          <p class="y-app-shell__group-title">Navigation</p>
          <button
            v-for="(item, idx) in nav"
            :key="item.label ?? idx"
            type="button"
            class="y-app-shell__side-link"
            :class="{ 'is-active': item.active }"
            @click="onItemClick(item, $event)"
          >
            {{ item.label }}
          </button>
        </div>

        <div v-for="(group, gIdx) in sidebar" :key="group.title ?? gIdx" class="y-app-shell__group">
          <p v-if="group.title" class="y-app-shell__group-title">{{ group.title }}</p>
          <button
            v-for="(item, iIdx) in (group.items || [])"
            :key="item.label ?? iIdx"
            type="button"
            class="y-app-shell__side-link"
            :class="{ 'is-active': item.active }"
            @click="onItemClick(item, $event)"
          >
            <span>{{ item.label }}</span>
            <small v-if="item.badge">{{ item.badge }}</small>
          </button>
        </div>
      </div>
    </YDrawer>
  </div>
</template>

<style scoped>
.y-app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
}

.y-app-shell.is-contained {
  min-height: 320px;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.y-app-shell__header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: var(--glass);
  border-bottom: 1px solid var(--border);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}

.y-app-shell.is-contained .y-app-shell__header {
  position: relative;
}

.y-app-shell__header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  max-width: var(--y-shell-max, 1280px);
  height: var(--header-h, 64px);
  margin: 0 auto;
  padding: 0 var(--gutter, 24px);
}

.y-app-shell__brand-wrap {
  flex: none;
}

.y-app-shell__brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--text);
  font-size: 16px;
  font-weight: 800;
  letter-spacing: -0.02em;
  text-decoration: none;
  white-space: nowrap;
}

.y-app-shell__logo {
  display: block;
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.y-app-shell__nav {
  display: flex;
  align-items: center;
  gap: 18px;
  min-width: 0;
}

.y-app-shell__nav-link {
  padding: 6px 2px;
  color: var(--text-2);
  background: transparent;
  border: 0;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 13.5px;
  font-weight: 550;
  text-decoration: none;
  white-space: nowrap;
  transition: color 140ms var(--ease-out);
}

.y-app-shell__nav-link:hover {
  color: var(--text);
}

.y-app-shell__nav-link.is-active {
  color: var(--accent);
  font-weight: 680;
}

.y-app-shell__actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.y-app-shell__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 0 11px;
  color: var(--text-2);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 9px;
  cursor: pointer;
  font-family: var(--font-ui);
  font-size: 12px;
  font-weight: 600;
  transition: color 140ms var(--ease-out), border-color 140ms var(--ease-out), background-color 140ms var(--ease-out);
}

.y-app-shell__btn:hover {
  color: var(--accent);
  border-color: var(--accent);
  background: var(--surface-2);
}

.y-app-shell__menu-btn {
  display: none;
}

.y-app-shell__body {
  flex: 1 1 auto;
  width: 100%;
  max-width: var(--y-shell-max, 1280px);
  margin: 0 auto;
}

.y-app-shell__body.is-full-bleed {
  max-width: none;
}

.y-app-shell__body.has-sidebar {
  display: grid;
  grid-template-columns: 224px minmax(0, 1fr);
  gap: 28px;
  padding: 24px var(--gutter, 24px);
}

.y-app-shell__sidebar {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding-right: 16px;
  border-right: 1px solid var(--border);
}

.y-app-shell__group {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.y-app-shell__group-title {
  margin: 0 0 4px;
  padding: 0 10px;
  color: var(--text-3);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.y-app-shell__side-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 7px 10px;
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

.y-app-shell__side-link:hover {
  color: var(--text);
  background: var(--surface-2);
}

.y-app-shell__side-link.is-active {
  color: var(--accent);
  background: var(--accent-soft);
  font-weight: 680;
}

.y-app-shell__side-link small {
  padding: 1px 6px;
  color: var(--accent-ink);
  background: var(--accent-soft);
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 10.5px;
}

.y-app-shell__main {
  min-width: 0;
}

.y-app-shell.is-contained .y-app-shell__main {
  padding: 20px;
}

.y-app-shell.is-contained .y-app-shell__body.has-sidebar .y-app-shell__main {
  padding: 0;
}

.y-app-shell__footer {
  background: var(--surface);
  border-top: 1px solid var(--border);
}

.y-app-shell__footer-inner {
  max-width: var(--y-shell-max, 1280px);
  margin: 0 auto;
  padding: 18px var(--gutter, 24px);
  color: var(--text-3);
  font-size: 12.5px;
}

.y-app-shell__drawer-nav {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

@media (max-width: 820px) {
  .y-app-shell:not(.is-contained) .y-app-shell__nav,
  .y-app-shell:not(.is-contained) .y-app-shell__sidebar {
    display: none;
  }

  .y-app-shell:not(.is-contained) .y-app-shell__menu-btn {
    display: inline-flex;
  }

  .y-app-shell:not(.is-contained) .y-app-shell__body.has-sidebar {
    grid-template-columns: minmax(0, 1fr);
    padding: 18px var(--gutter, 16px);
  }
}
</style>

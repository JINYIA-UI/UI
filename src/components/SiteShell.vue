<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import { YBackTop, YDialog, YEmpty, YInput, YLocaleSwitch } from '@/components/ui'
import { useAppearance } from '@/composables/useAppearance'
import { useLocale } from '@/composables/useLocale'
import { allComponents } from '@/data/components'

const route = useRoute()
const router = useRouter()
const { theme, toggleTheme } = useAppearance()
const { locale, setLocale, t } = useLocale()

const navItems = computed(() => [
  { to: '/docs', match: 'docs', label: t('Docs', '文档') },
  { to: '/components/button', match: 'components', label: t('Components', '组件') },
  { to: '/vuepress', match: 'vuepress', label: t('VuePress', 'VuePress 主题') },
  { to: '/theme', match: 'theme', label: t('Theme', '主题') },
])

const mobileMenuOpen = ref(false)
const searchOpen = ref(false)
const searchQuery = ref('')

const nextThemeLabel = computed(() =>
  theme.value === 'paper' ? t('Dark', '深色') : t('Light', '浅色'),
)

const searchResults = computed(() => {
  const kw = searchQuery.value.trim().toLowerCase()
  if (!kw) return allComponents
  return allComponents.filter((item) =>
    [
      item.name,
      item.title.en,
      item.title.zh,
      item.group.en,
      item.group.zh,
      item.summary.en,
      item.summary.zh,
      item.slug,
    ].some((field) => field.toLowerCase().includes(kw)),
  )
})

function isActive(match) {
  if (match === 'docs') return route.name === 'docs'
  if (match === 'components') return route.name === 'components'
  if (match === 'vuepress') return route.name === 'vuepress'
  if (match === 'theme') return route.name === 'theme'
  return false
}

function openSearch() {
  searchQuery.value = ''
  searchOpen.value = true
}

function goComponent(slug) {
  searchOpen.value = false
  mobileMenuOpen.value = false
  router.push(`/components/${slug}`)
}

function onSearchEnter() {
  if (searchResults.value.length > 0) {
    goComponent(searchResults.value[0].slug)
  }
}

function onGlobalKeydown(event) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    if (searchOpen.value) searchOpen.value = false
    else openSearch()
  }
}

watch(
  () => route.fullPath,
  () => {
    mobileMenuOpen.value = false
  },
)

onMounted(() => {
  window.addEventListener('keydown', onGlobalKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onGlobalKeydown)
})
</script>

<template>
  <div class="site">
    <a class="skip-link" href="#main-content">{{ t('Skip to content', '跳到主要内容') }}</a>

    <header class="site-header">
      <div class="container site-header__inner">
        <div class="site-header__left">
          <RouterLink to="/" class="brand" aria-label="JINYIA UI">
            <img class="brand__mark" src="/mark.png" alt="" width="26" height="26" />
            <span class="brand__name">JINYIA <b>UI</b></span>
          </RouterLink>
        </div>

        <nav class="site-nav" :aria-label="t('Primary navigation', '主导航')">
          <RouterLink
            v-for="item in navItems"
            :key="item.match"
            :to="item.to"
            class="site-nav__link"
            :class="{ 'is-active': isActive(item.match) }"
            :aria-current="isActive(item.match) ? 'page' : undefined"
          >
            {{ item.label }}
          </RouterLink>
        </nav>

        <div class="site-header__right">
          <button
            type="button"
            class="search-trigger"
            :aria-label="t('Search components (Ctrl+K)', '搜索组件 (Ctrl+K)')"
            @click="openSearch"
          >
            <span>{{ t('Search...', '搜索...') }}</span>
            <span class="kbd">⌘K</span>
          </button>

          <span class="header-divider" aria-hidden="true"></span>

          <YLocaleSwitch
            :model-value="locale"
            size="sm"
            @update:model-value="setLocale"
          />

          <button
            type="button"
            class="header-btn"
            :aria-label="theme === 'paper' ? t('Switch to dark mode', '切换到深色模式') : t('Switch to light mode', '切换到浅色模式')"
            @click="toggleTheme"
          >
            {{ nextThemeLabel }}
          </button>

          <a
            href="https://github.com/JINYIA-UI/ui"
            target="_blank"
            rel="noopener noreferrer"
            class="header-btn header-btn--github"
            aria-label="GitHub repository"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
            <span>GitHub</span>
          </a>

          <button
            type="button"
            class="header-btn mobile-toggle"
            :aria-expanded="mobileMenuOpen"
            :aria-label="t('Toggle menu', '展开菜单')"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            {{ mobileMenuOpen ? t('Close', '收起') : t('Menu', '菜单') }}
          </button>
        </div>
      </div>

      <nav v-if="mobileMenuOpen" class="mobile-nav" :aria-label="t('Mobile navigation', '移动端导航')">
        <div class="container mobile-nav__inner">
          <RouterLink
            v-for="item in navItems"
            :key="item.match"
            :to="item.to"
            class="mobile-nav__link"
            :class="{ 'is-active': isActive(item.match) }"
          >
            {{ item.label }}
          </RouterLink>
          <button type="button" class="mobile-nav__link" @click="openSearch">
            {{ t('Search components', '搜索组件') }}
          </button>
        </div>
      </nav>
    </header>

    <main id="main-content" class="site-main" tabindex="-1">
      <RouterView />
    </main>

    <footer class="site-footer">
      <div class="container site-footer__inner">
        <div class="site-footer__brand">
          <img src="/mark.png" alt="" width="20" height="20" />
          <span>JINYIA UI</span>
          <span class="site-footer__sep" aria-hidden="true">·</span>
          <a
            href="https://github.com/JINYIA-UI/ui/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            class="site-footer__license"
          >
            {{ t('Released under the MIT License', '使用 MIT License 协议开源') }}
          </a>
        </div>

        <nav class="site-footer__links" :aria-label="t('Footer links', '页脚链接')">
          <RouterLink to="/docs">{{ t('Docs', '文档') }}</RouterLink>
          <RouterLink to="/components/button">{{ t('Components', '组件') }}</RouterLink>
          <RouterLink to="/vuepress">{{ t('VuePress', 'VuePress 主题') }}</RouterLink>
          <RouterLink to="/theme">{{ t('Theme', '主题') }}</RouterLink>
        </nav>
      </div>
    </footer>

    <YDialog v-model="searchOpen" :title="t('Search components', '搜索组件')" size="md">
      <div class="search-modal">
        <YInput
          v-model="searchQuery"
          :placeholder="t('Type a name like button, input, dialog...', '输入组件名，例如 button、input、dialog')"
          autofocus
          clearable
          @enter="onSearchEnter"
        />

        <ul v-if="searchResults.length" class="search-list" role="listbox" :aria-label="t('Results', '搜索结果')">
          <li v-for="item in searchResults" :key="item.slug">
            <button type="button" class="search-item" @click="goComponent(item.slug)">
              <div class="search-item__main">
                <strong>{{ item.name }}</strong>
                <span>{{ locale === 'zh' ? item.title.zh : item.title.en }}</span>
              </div>
              <span class="search-item__group">{{ locale === 'zh' ? item.group.zh : item.group.en }}</span>
            </button>
          </li>
        </ul>

        <YEmpty
          v-else
          :title="t('No matching components', '未找到匹配组件')"
          :description="t('Try YInput, form, or dialog.', '试试 YInput、表单或弹窗')"
          compact
        />
      </div>
    </YDialog>

    <YBackTop :label="t('Top', '顶部')" />
  </div>
</template>

<style scoped>
.site {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.skip-link {
  position: fixed;
  top: 8px;
  left: 12px;
  z-index: 300;
  padding: 9px 14px;
  color: var(--button-primary-text);
  background: var(--button-primary);
  border-radius: var(--radius-pill);
  font-size: 12px;
  font-weight: 700;
  transform: translateY(-160%);
}

.skip-link:focus {
  transform: translateY(0);
}

/* ---------- Minimal top header matching Nuxt UI ---------- */
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--glass);
  border-bottom: 1px solid var(--border);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}

.site-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  height: var(--header-h);
}

.site-header__left {
  display: flex;
  align-items: center;
  flex: none;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.brand__mark {
  display: block;
  width: 26px;
  height: 26px;
  object-fit: contain;
}

.brand__name {
  color: var(--text);
  font-size: 17px;
  font-weight: 800;
  letter-spacing: -0.025em;
  white-space: nowrap;
}

.brand__name b {
  color: var(--accent);
  font-weight: 800;
}

.site-nav {
  display: flex;
  align-items: center;
  gap: 22px;
}

.site-nav__link {
  padding: 6px 2px;
  color: var(--text-2);
  font-size: 14px;
  font-weight: 550;
  line-height: 1.2;
  white-space: nowrap;
}

.site-nav__link:hover {
  color: var(--text);
}

.site-nav__link.is-active {
  color: var(--accent);
  font-weight: 680;
}

.site-header__right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

.site-header__right :deep(.y-locale__btn) {
  height: 34px;
  border-color: var(--border);
  background: var(--surface);
}

.header-divider {
  width: 1px;
  height: 16px;
  margin: 0 2px;
  background: var(--border);
}

.search-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 34px;
  padding: 0 6px 0 12px;
  color: var(--text-3);
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: 9px;
  cursor: pointer;
  font-size: 12.5px;
  transition: color 140ms var(--ease-out), border-color 140ms var(--ease-out), background-color 140ms var(--ease-out);
}

.search-trigger:hover {
  color: var(--text);
  background: var(--surface);
  border-color: var(--accent);
}

.header-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 34px;
  padding: 0 11px;
  color: var(--text-2);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 9px;
  cursor: pointer;
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition: color 140ms var(--ease-out), border-color 140ms var(--ease-out), background-color 140ms var(--ease-out);
}

.header-btn--github {
  color: var(--text);
}

.header-btn--github svg {
  display: block;
  flex: none;
}

.header-btn:hover {
  color: var(--accent);
  border-color: var(--accent);
  background: var(--surface-2);
}

.mobile-toggle {
  display: none;
}

.mobile-nav {
  background: var(--surface);
  border-top: 1px solid var(--border);
}

.mobile-nav__inner {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-top: 10px;
  padding-bottom: 12px;
}

.mobile-nav__link {
  padding: 10px 12px;
  color: var(--text-2);
  background: transparent;
  border: 0;
  border-radius: 10px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 550;
  text-align: left;
}

.mobile-nav__link:hover {
  color: var(--text);
  background: var(--surface-2);
}

.mobile-nav__link.is-active {
  color: var(--accent);
  background: var(--accent-soft);
  font-weight: 680;
}

/* ---------- Main & Footer ---------- */
.site-main {
  flex: 1 1 auto;
  min-width: 0;
}

.site-main:focus {
  outline: none;
}

.site-footer {
  margin-top: 56px;
  background: var(--surface);
  border-top: 1px solid var(--border);
}

.site-footer__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 24px;
  padding-top: 22px;
  padding-bottom: 22px;
}

.site-footer__brand {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  color: var(--text-2);
  font-size: 13px;
  font-weight: 650;
}

.site-footer__sep {
  color: var(--border-strong);
  font-weight: 400;
}

.site-footer__license {
  color: var(--text-3);
  font-size: 12.5px;
  font-weight: 500;
  text-decoration: none;
  transition: color 140ms var(--ease-out);
}

.site-footer__license:hover {
  color: var(--accent);
}

.site-footer__links {
  display: flex;
  align-items: center;
  gap: 18px;
  color: var(--text-3);
  font-size: 13px;
  font-weight: 500;
}

.site-footer__links a:hover {
  color: var(--accent);
}

/* ---------- Search modal ---------- */
.search-modal {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.search-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-height: 340px;
  overflow-y: auto;
}

.search-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding: 10px 12px;
  color: inherit;
  background: transparent;
  border: 0;
  border-radius: 12px;
  cursor: pointer;
  text-align: left;
}

.search-item:hover {
  background: var(--accent-soft);
}

.search-item__main {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}

.search-item__main strong {
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 700;
}

.search-item__main span {
  color: var(--text-2);
  font-size: 13px;
}

.search-item__group {
  color: var(--text-3);
  font-size: 11.5px;
  white-space: nowrap;
}

@media (max-width: 820px) {
  .site-nav,
  .search-trigger,
  .header-divider {
    display: none;
  }

  .mobile-toggle {
    display: inline-flex;
  }
}

@media (max-width: 640px) {
  .brand__name {
    font-size: 15.5px;
  }

  .site-header__right {
    gap: 6px;
  }

  .header-btn,
  .site-header__right :deep(.y-locale__btn) {
    height: 32px;
    padding: 0 9px;
    font-size: 12px;
  }

  .header-btn--github {
    width: 32px;
    padding: 0;
  }

  .header-btn--github span {
    display: none;
  }

  .site-footer__inner {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>

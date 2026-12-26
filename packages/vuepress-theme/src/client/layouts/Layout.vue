<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import {
  usePageData,
  usePageFrontmatter,
  useRoute,
  useRouter,
  useSiteLocaleData,
  withBase,
} from 'vuepress/client'
import {
  YAppShell,
  YBadge,
  YButton,
  YCard,
  YDocsLayout,
  pushToast,
} from '@jinyia-ui/ui'

const pageData = usePageData()
const frontmatter = usePageFrontmatter()
const siteLocale = useSiteLocaleData()
const route = useRoute()
const router = useRouter()

const themeOptions = typeof __JINYIA_THEME_OPTIONS__ !== 'undefined' ? __JINYIA_THEME_OPTIONS__ : {}

const brand = computed(() => themeOptions.brand || siteLocale.value?.title || 'JINYIA UI')
const logoUrl = computed(() => (themeOptions.logo ? withBase(themeOptions.logo) : ''))
const heroImageUrl = computed(() =>
  frontmatter.value.heroImage ? withBase(frontmatter.value.heroImage) : '',
)

const navItems = computed(() => {
  const list = Array.isArray(themeOptions.navbar) ? themeOptions.navbar : []
  return list.map((item) => {
    const to = item.link || item.to
    const isExternal = Boolean(to && /^https?:\/\//.test(to))
    return {
      label: item.text || item.label || '',
      to: isExternal ? undefined : to,
      href: isExternal ? to : undefined,
      active: !isExternal && to ? route.path === to || (to !== '/' && route.path.startsWith(to)) : false,
    }
  })
})

function resolveSidebarGroups(sidebarConfig, currentPath) {
  if (!sidebarConfig) return []
  let rawGroups = []
  if (Array.isArray(sidebarConfig)) {
    rawGroups = sidebarConfig
  } else if (typeof sidebarConfig === 'object') {
    const keys = Object.keys(sidebarConfig).sort((a, b) => b.length - a.length)
    const match = keys.find((prefix) => currentPath.startsWith(prefix))
    rawGroups = match ? sidebarConfig[match] : []
  }

  return rawGroups.map((group) => {
    if (typeof group === 'string') {
      return {
        items: [{ label: group, to: group, active: currentPath === group }],
      }
    }
    if (Array.isArray(group.children) || Array.isArray(group.items)) {
      const items = (group.children || group.items || []).map((child) => {
        if (typeof child === 'string') {
          return { label: child, to: child, active: currentPath === child }
        }
        const to = child.link || child.to
        const isExternal = Boolean(to && /^https?:\/\//.test(to))
        return {
          label: child.text || child.label || '',
          to: isExternal ? undefined : to,
          href: isExternal ? to : undefined,
          badge: child.badge,
          active: !isExternal && to ? currentPath === to : false,
        }
      })
      return {
        title: group.text || group.title || '',
        items,
      }
    }
    const to = group.link || group.to
    return {
      items: [{ label: group.text || group.label || '', to, active: currentPath === to }],
    }
  })
}

const sidebarGroups = computed(() => resolveSidebarGroups(themeOptions.sidebar, route.path))

const flatSidebarItems = computed(() =>
  sidebarGroups.value.flatMap((group) => group.items.filter((item) => item.to)),
)

const currentIndex = computed(() =>
  flatSidebarItems.value.findIndex((item) => item.to === route.path),
)

const prevItem = computed(() => {
  if (!themeOptions.prevNext || currentIndex.value <= 0) return null
  return flatSidebarItems.value[currentIndex.value - 1]
})

const nextItem = computed(() => {
  if (!themeOptions.prevNext || currentIndex.value === -1) return null
  return flatSidebarItems.value[currentIndex.value + 1] || null
})

const scannedToc = ref([])

function scanDomHeaders() {
  if (typeof document === 'undefined') return
  const nodes = Array.from(document.querySelectorAll('.jy-vp-prose h2[id], .jy-vp-prose h3[id]'))
  scannedToc.value = nodes.map((el) => ({
    id: el.id,
    text: (el.textContent || '').replace(/^#\s*/, '').trim(),
    level: el.tagName === 'H3' ? 3 : 2,
  }))
}

onMounted(() => {
  nextTick(scanDomHeaders)
})

watch(
  () => route.path,
  () => {
    scannedToc.value = []
    nextTick(scanDomHeaders)
  },
)

const tocItems = computed(() => {
  if (!themeOptions.toc || frontmatter.value.toc === false) return []
  const headers = pageData.value?.headers || []
  if (headers.length > 0) {
    const out = []
    for (const h of headers) {
      out.push({ id: h.slug, text: h.title, level: h.level })
      if (Array.isArray(h.children)) {
        for (const child of h.children) {
          out.push({ id: child.slug, text: child.title, level: child.level })
        }
      }
    }
    return out
  }
  return scannedToc.value
})

const isHome = computed(() => frontmatter.value.home === true)

function onNavigate(item) {
  if (item?.to) {
    router.push(item.to)
  }
}

function onActionClick(action) {
  const link = action?.link || '/'
  if (/^https?:\/\//.test(link)) {
    if (typeof window !== 'undefined') window.open(link, '_blank', 'noopener,noreferrer')
    return
  }
  router.push(link)
}

async function copyInstall(cmd) {
  if (!cmd || typeof navigator === 'undefined') return
  try {
    await navigator.clipboard.writeText(cmd)
    pushToast({ title: 'Copied', message: cmd, tone: 'success', duration: 2000 })
  } catch {
    pushToast({ title: 'Copy failed', tone: 'warning', duration: 2000 })
  }
}
</script>

<template>
  <YAppShell
    :brand="brand"
    :logo="logoUrl"
    :nav="navItems"
    :show-theme-toggle="themeOptions.darkMode !== false"
    :full-bleed-body="isHome"
    @navigate="onNavigate"
  >
    <template v-if="themeOptions.repo" #actions>
      <a
        :href="themeOptions.repo"
        target="_blank"
        rel="noopener noreferrer"
        class="jy-vp-repo"
      >
        {{ themeOptions.repoLabel || 'GitHub' }}
      </a>
    </template>

    <!-- Home Layout -->
    <div v-if="isHome" class="jy-vp-home">
      <section class="jy-vp-hero">
        <div class="jy-vp-hero__inner">
          <img
            v-if="heroImageUrl"
            :src="heroImageUrl"
            :alt="frontmatter.heroAlt || brand"
            class="jy-vp-hero__logo"
            width="56"
            height="56"
          />
          <YBadge v-if="frontmatter.heroBadge" tone="info" size="sm">
            {{ frontmatter.heroBadge }}
          </YBadge>
          <h1 class="jy-vp-hero__title">
            {{ frontmatter.heroText || brand }}
          </h1>
          <p v-if="frontmatter.tagline" class="jy-vp-hero__tagline">
            {{ frontmatter.tagline }}
          </p>

          <div v-if="Array.isArray(frontmatter.actions) && frontmatter.actions.length" class="jy-vp-hero__actions">
            <YButton
              v-for="action in frontmatter.actions"
              :key="action.text"
              :variant="action.type === 'secondary' ? 'outline' : 'ink'"
              size="lg"
              @click="onActionClick(action)"
            >
              {{ action.text }}
            </YButton>
          </div>

          <button
            v-if="frontmatter.installCommand"
            type="button"
            class="jy-vp-install"
            @click="copyInstall(frontmatter.installCommand)"
          >
            <code>{{ frontmatter.installCommand }}</code>
            <span>Copy</span>
          </button>
        </div>
      </section>

      <section
        v-if="Array.isArray(frontmatter.features) && frontmatter.features.length"
        class="jy-vp-features"
      >
        <YCard
          v-for="feat in frontmatter.features"
          :key="feat.title"
          :title="feat.title"
          padding="md"
          hoverable
        >
          <p>{{ feat.details }}</p>
        </YCard>
      </section>

      <section class="jy-vp-home-content jy-vp-prose">
        <Content />
      </section>
    </div>

    <!-- Docs Layout -->
    <YDocsLayout
      v-else
      :sidebar="sidebarGroups"
      :toc="tocItems"
      :prev="prevItem"
      :next="nextItem"
      :toc-title="themeOptions.tocTitle || 'On this page'"
      :filter-placeholder="themeOptions.filterPlaceholder || 'Filter...'"
      filterable
      @navigate="onNavigate"
    >
      <div class="jy-vp-prose">
        <Content />
      </div>
    </YDocsLayout>

    <template v-if="themeOptions.footer" #footer>
      <p class="jy-vp-footer">{{ themeOptions.footer }}</p>
    </template>
  </YAppShell>
</template>

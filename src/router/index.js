import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import DocsView from '@/views/DocsView.vue'
import ComponentsView from '@/views/ComponentsView.vue'
import ThemeView from '@/views/ThemeView.vue'
import VuePressView from '@/views/VuePressView.vue'
import { findComponentBySlug } from '@/data/components'
import { locale } from '@/composables/useLocale'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/docs',
      name: 'docs',
      component: DocsView,
    },
    {
      path: '/components',
      redirect: '/components/button',
    },
    {
      path: '/components/:slug',
      name: 'components',
      component: ComponentsView,
    },
    {
      path: '/theme',
      name: 'theme',
      component: ThemeView,
    },
    {
      path: '/vuepress',
      name: 'vuepress',
      component: VuePressView,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  if (to.name === 'docs') {
    document.title = locale.value === 'zh' ? '文档 · JINYIA UI' : 'Docs · JINYIA UI'
    return
  }
  if (to.name === 'components') {
    const comp = findComponentBySlug(String(to.params.slug || 'button'))
    const label = locale.value === 'zh' ? comp.title.zh : comp.title.en
    document.title = `${comp.name} ${label} · JINYIA UI`
    return
  }
  if (to.name === 'theme') {
    document.title = locale.value === 'zh' ? '主题 · JINYIA UI' : 'Theme · JINYIA UI'
    return
  }
  if (to.name === 'vuepress') {
    document.title = locale.value === 'zh' ? 'VuePress 主题 · JINYIA UI' : 'VuePress Theme · JINYIA UI'
    return
  }
  document.title = locale.value === 'zh' ? 'Jinyia UI — 现代 Vue 3 组件库' : 'Jinyia UI — A Modern Vue 3 Component Library.'
})

export default router

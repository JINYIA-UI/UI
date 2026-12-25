import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import ComponentsView from '@/views/ComponentsView.vue'
import ThemeView from '@/views/ThemeView.vue'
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
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.afterEach((to) => {
  if (to.name === 'components') {
    const comp = findComponentBySlug(String(to.params.slug || 'button'))
    const label = locale.value === 'zh' ? comp.title.zh : comp.title.en
    document.title = `${comp.name} ${label} · JINYIA UI`
    return
  }
  if (to.name === 'theme') {
    document.title = locale.value === 'zh' ? '主题与变量 · JINYIA UI' : 'Theme · JINYIA UI'
    return
  }
  document.title = locale.value === 'zh' ? 'JINYIA UI · Vue 3 组件库' : 'JINYIA UI · The Clean Vue UI Library'
})

export default router

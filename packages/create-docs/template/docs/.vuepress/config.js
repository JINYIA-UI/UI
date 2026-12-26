import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { jinyiaTheme } from '@jinyia-ui/vuepress-theme-jinyia'

export default defineUserConfig({
  bundler: viteBundler(),
  locales: {
    '/': {
      lang: 'en-US',
      title: 'JINYIA UI',
      description: 'Vue 3 UI components and VuePress 2 theme styled with Tencent Blue (#0052D9).',
    },
    '/zh/': {
      lang: 'zh-CN',
      title: 'JINYIA UI',
      description: 'Vue 3 组件库与 VuePress 2 主题，默认主色 #0052D9。',
    },
  },
  head: [
    ['link', { rel: 'icon', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
  ],
  theme: jinyiaTheme({
    brand: 'JINYIA UI',
    logo: '/mark.png',
    repo: 'https://github.com/JINYIA-UI/ui',
    locales: {
      '/': {
        selectLanguageName: 'English',
        selectLanguageShort: 'EN',
        navbar: [
          { text: 'Guide', link: '/guide/' },
          { text: 'Components', link: '/components/' },
          { text: 'Theme', link: '/theme/' },
        ],
        sidebar: {
          '/guide/': [
            {
              text: 'Guide',
              children: [
                { text: 'Getting Started', link: '/guide/' },
                { text: 'Components (44)', link: '/components/' },
                { text: 'Theme Tokens', link: '/theme/' },
              ],
            },
          ],
          '/components/': [
            {
              text: 'Overview',
              children: [{ text: 'All Components (44)', link: '/components/' }],
            },
            {
              text: 'Categories',
              children: [
                { text: 'Elements (7)', link: '/components/elements.html' },
                { text: 'Forms (11)', link: '/components/forms.html' },
                { text: 'Data Display (11)', link: '/components/data-display.html' },
                { text: 'Navigation (5)', link: '/components/navigation.html' },
                { text: 'Overlays (7)', link: '/components/overlays.html' },
                { text: 'Layouts (3)', link: '/components/layouts.html' },
              ],
            },
          ],
          '/theme/': [
            {
              text: 'Theme',
              children: [
                { text: 'Colors & Radius', link: '/theme/' },
                { text: 'Getting Started', link: '/guide/' },
                { text: 'All Components (44)', link: '/components/' },
              ],
            },
          ],
        },
        tocTitle: 'On this page',
        filterPlaceholder: 'Filter docs...',
        notFoundText: 'Page not found',
        backToHome: 'Back to home',
        footer: 'MITNC-1.1 · JINYIA UI',
      },
      '/zh/': {
        selectLanguageName: '简体中文',
        selectLanguageShort: '中文',
        navbar: [
          { text: '指南', link: '/zh/guide/' },
          { text: '组件', link: '/components/' },
          { text: '主题', link: '/theme/' },
        ],
        sidebar: {
          '/zh/guide/': [
            {
              text: '指南',
              children: [
                { text: '安装与上手', link: '/zh/guide/' },
                { text: '组件总览 (44)', link: '/components/' },
                { text: '主题与变量', link: '/theme/' },
              ],
            },
          ],
        },
        tocTitle: '本页目录',
        filterPlaceholder: '筛选文档...',
        notFoundText: '页面不存在',
        backToHome: '返回首页',
        footer: 'MITNC-1.1 · JINYIA UI',
      },
    },
  }),
})

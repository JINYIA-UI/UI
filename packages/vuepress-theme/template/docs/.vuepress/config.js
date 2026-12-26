import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { jinyiaTheme } from '@jinyia-ui/vuepress-theme-jinyia'

export default defineUserConfig({
  bundler: viteBundler(),
  lang: 'zh-CN',
  title: 'JINYIA UI',
  description: 'Vue 3 UI components and page layouts styled with Tencent Blue (#0052D9).',
  head: [
    ['link', { rel: 'icon', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
  ],
  theme: jinyiaTheme({
    brand: 'JINYIA UI',
    logo: '/mark.png',
    repo: 'https://github.com/JINYIA-UI/ui',
    navbar: [
      { text: '指南', link: '/guide/' },
      { text: '组件', link: '/components/' },
      { text: '主题', link: '/theme/' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          children: [
            { text: '安装与上手', link: '/guide/' },
            { text: '组件总览', link: '/components/' },
            { text: '主题与变量', link: '/theme/' },
          ],
        },
      ],
      '/components/': [
        {
          text: '概览',
          children: [{ text: '全部组件 (39)', link: '/components/' }],
        },
        {
          text: '组件分类',
          children: [
            { text: '基础组件 (7)', link: '/components/elements.html' },
            { text: '表单组件 (10)', link: '/components/forms.html' },
            { text: '数据展示 (10)', link: '/components/data-display.html' },
            { text: '导航组件 (3)', link: '/components/navigation.html' },
            { text: '弹窗与提示 (6)', link: '/components/overlays.html' },
            { text: '页面布局 (3)', link: '/components/layouts.html' },
          ],
        },
      ],
      '/theme/': [
        {
          text: '主题',
          children: [
            { text: '颜色与圆角', link: '/theme/' },
            { text: '安装与上手', link: '/guide/' },
            { text: '全部组件 (39)', link: '/components/' },
          ],
        },
      ],
    },
    tocTitle: '本页目录',
    filterPlaceholder: '筛选文档...',
    notFoundText: '页面不存在',
    backToHome: '返回首页',
    footer: 'MIT Licensed · JINYIA UI',
  }),
})

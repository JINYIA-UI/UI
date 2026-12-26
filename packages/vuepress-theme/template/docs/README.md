---
home: true
heroImage: /mark.png
heroAlt: JINYIA UI
heroBadge: v0.6.2 · 43 Components
heroText: JINYIA UI
tagline: "Vue 3 组件库与 VuePress 2 文档主题，默认主色 #0052D9。"
installCommand: npm install @jinyia-ui/ui
actions:
  - text: 开始使用
    link: /guide/
  - text: 浏览组件
    link: /components/
    type: secondary
  - text: 主题配色
    link: /theme/
    type: secondary
features:
  - title: 43 个 Vue 3 组件
    details: 包含表单、日期选择、树形列表、命令面板、弹窗与三栏文档布局。
  - title: CSS 变量主题
    details: "浅色主色 #0052D9，深色主色 #4582e6，直接覆盖变量即可修改配色。"
  - title: 文档模板
    details: 内置站点 Logo、导航、侧栏筛选、目录高亮与 Markdown 组件演示。
---

<script setup>
import { ref } from 'vue'

const activeTab = ref('form')
const tabItems = [
  { value: 'form', label: '表单' },
  { value: 'status', label: '状态' },
]
const projectName = ref('jinyia-docs')
const enabled = ref(true)
const progress = ref(68)
</script>

## 组件预览

<div class="jy-demo-grid">
<YCard title="按钮与标签" subtitle="YButton / YBadge" padding="md">
<div class="jy-demo-stack">
<div class="jy-demo-row">
<YButton size="sm">主按钮</YButton>
<YButton variant="outline" size="sm">描边</YButton>
<YButton variant="paper" size="sm">次级</YButton>
</div>
<div class="jy-demo-row">
<YBadge tone="info" size="sm">进行中</YBadge>
<YBadge tone="success" size="sm">已完成</YBadge>
<YBadge tone="warning" size="sm">待检查</YBadge>
</div>
</div>
</YCard>
<YCard title="切换与表单" subtitle="YTabs / YInput / YSwitch" padding="md">
<div class="jy-demo-stack">
<YTabs v-model="activeTab" :items="tabItems" label="首页预览切换" />
<div v-if="activeTab === 'form'" class="jy-demo-stack">
<YInput v-model="projectName" label="项目名称" size="sm" clearable />
<YSwitch v-model="enabled" label="启用深色模式支持" show-label size="sm" />
</div>
<div v-else class="jy-demo-stack">
<YProgress v-model:value="progress" label="构建进度" />
<YAlert tone="info" compact>可拖动上方进度条直接调整数值。</YAlert>
</div>
</div>
</YCard>
<YCard title="快速导航" subtitle="文档与模板" padding="md">
<div class="jy-demo-stack">
<p class="jy-demo-note">由 @jinyia-ui/create-docs 生成，包含 mark.png、favicon.png、43 个组件文档和主题变量说明。支持 --minimal 生成精简版。</p>
<div class="jy-demo-row">
<YBadge tone="neutral" size="sm">docs/.vuepress/public/mark.png</YBadge>
<YBadge tone="neutral" size="sm">docs/.vuepress/dist</YBadge>
</div>
</div>
</YCard>
</div>

<script setup>
import { ref } from 'vue'

const progress = ref(64)
const openAcc = ref('install')
const accItems = [
  { value: 'install', title: '安装方式', content: '执行 npm install @jinyia-ui/ui，并在入口文件引入 @jinyia-ui/ui/style.css。' },
  { value: 'theme', title: '如何自定义主题色', content: '在全局样式中覆盖 --accent 与 --button-primary 变量。' },
]

const columns = [
  { key: 'name', label: '组件名', mono: true },
  { key: 'group', label: '分类' },
  { key: 'status', label: '状态' },
]
const rows = [
  { id: 1, name: 'YButton', group: '基础组件', status: '稳定' },
  { id: 2, name: 'YSelect', group: '表单组件', status: '稳定' },
  { id: 3, name: 'YDocsLayout', group: '页面布局', status: '稳定' },
]

const descItems = [
  { key: 'pkg', label: '包名', value: '@jinyia-ui/ui' },
  { key: 'version', label: '版本', value: '0.6.2' },
  { key: 'color', label: '主色', value: '#0052D9' },
  { key: 'license', label: '协议', value: 'MITNC-1.1' },
]

const selectedNode = ref('forms')
const treeNodes = [
  {
    id: 'docs',
    label: 'docs/',
    children: [
      { id: 'guide', label: 'guide/README.md' },
      { id: 'forms', label: 'components/forms.md', note: '11' },
    ],
  },
  { id: 'theme', label: 'theme/README.md' },
]

const timelineItems = [
  { id: 1, title: '发布 @jinyia-ui/ui 0.6.1', time: '2026-12', tone: 'success', description: '补齐 39 个组件与 SSR 保护。' },
  { id: 2, title: '发布 VuePress 主题 0.1.2', time: '2026-12', tone: 'info', description: '内置站点 Logo 与完整文档模板。' },
]
</script>

# 数据展示

包含 `YProgress`、`YAlert`、`YCard`、`YAccordion`、`YStat`、`YTable`、`YDescriptions`、`YTimeline`、`YSkeleton`、`YEmpty` 与 `YTree` 共 11 个组件。

## YProgress 进度条

<div class="jy-demo">
<div class="jy-demo-grid" style="align-items: center;">
<YProgress v-model:value="progress" label="可拖动进度条" />
<div class="jy-demo-row">
<YProgress :value="progress" variant="ring" sublabel="完成度" />
</div>
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `number` | `0` | 进度（0–100） |
| `variant` | `'bar' \| 'ring'` | `'bar'` | 横条或圆环 |
| `tone` | `'accent' \| 'success' \| 'warning' \| 'danger'` | `'accent'` | 色调 |
| `interactive` | `boolean` | `true` | 横条模式下允许拖动 |

## YAlert 提示条

<div class="jy-demo">
<div class="jy-demo-stack">
<YAlert tone="info" title="提示">静态产物输出至 docs/.vuepress/dist。</YAlert>
<YAlert tone="success" compact>构建完成，无报错。</YAlert>
<YAlert tone="warning" compact>国内镜像延迟时请指定官方 npm 源。</YAlert>
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `tone` | `'info' \| 'success' \| 'warning' \| 'danger' \| 'neutral'` | `'info'` | 语义色调 |
| `title` | `string` | `''` | 可选标题 |
| `compact` | `boolean` | `false` | 紧凑内边距 |
| `closable` | `boolean` | `false` | 允许关闭 |

## YCard 卡片

<div class="jy-demo">
<YCard title="构建概览" subtitle="最新一次发布" hoverable>
<p class="jy-demo-note">所有静态资源已完成压缩并输出。</p>
</YCard>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title / subtitle` | `string` | `''` | 标题与副标题 |
| `padding` | `'sm' \| 'md' \| 'lg'` | `'md'` | 内边距 |
| `hoverable` | `boolean` | `false` | 悬停高亮边框 |

## YAccordion 折叠面板

<div class="jy-demo">
<YAccordion v-model="openAcc" :items="accItems" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string \| string[]` | `''` | 展开项 |
| `items` | `Array<{ value, title, content }>` | `[]` | 面板数据 |
| `multiple` | `boolean` | `false` | 允许同时展开多项 |

## YStat 指标卡

<div class="jy-demo">
<div class="jy-demo-grid">
<YStat label="组件数量" :value="39" delta="+12" delta-tone="up" note="覆盖 6 大分类" />
<YStat label="主题主色" value="#0052D9" note="腾讯蓝默认变量" tone="none" />
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `label / value` | `string \| number` | `''` | 指标名称与主数值 |
| `delta` | `string` | `''` | 变化幅度 |
| `deltaTone` | `'up' \| 'down' \| 'neutral'` | `'neutral'` | 变化色调 |

## YTable 表格

<div class="jy-demo">
<YTable :columns="columns" :rows="rows" striped />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `columns` | `Array<{ key, label, align?, width?, mono? }>` | `[]` | 列配置 |
| `rows` | `Array<Record<string, any>>` | `[]` | 行数据 |
| `striped / compact` | `boolean` | `false` | 斑马纹与紧凑模式 |

## YDescriptions 描述列表

<div class="jy-demo">
<YDescriptions title="包信息" :items="descItems" :columns="2" bordered />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `Array<{ key?, label, value, span? }>` | `[]` | 条目列表 |
| `columns` | `number` | `2` | 每行列数（1–4） |
| `bordered` | `boolean` | `false` | 网格边框 |

## YTimeline 时间线

<div class="jy-demo">
<YTimeline :items="timelineItems" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `Array<{ id?, title, time?, description?, tone? }>` | `[]` | 事件列表 |

## YSkeleton 骨架屏

<div class="jy-demo">
<div class="jy-demo-stack">
<YSkeleton :lines="3" />
<YSkeleton variant="rect" width="100%" height="40px" radius="10px" />
</div>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `variant` | `'text' \| 'rect' \| 'circle'` | `'text'` | 占位形状 |
| `lines` | `number` | `1` | 文本行数 |
| `animated` | `boolean` | `true` | 流光动画 |

## YEmpty 空状态

<div class="jy-demo">
<YEmpty title="暂无记录" description="创建第一条配置后会显示在这里。" compact>
<template #action>
<YButton size="sm">新建配置</YButton>
</template>
</YEmpty>
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title / description` | `string` | `'暂无内容' / ''` | 标题与说明 |
| `compact` | `boolean` | `false` | 紧凑间距 |

## YTree 树形控件

<div class="jy-demo">
<YTree v-model="selectedNode" :nodes="treeNodes" :default-expanded-ids="['docs']" />
</div>

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `string \| number` | `''` | 当前选中节点 id |
| `nodes` | `Array<{ id, label, note?, children?, disabled? }>` | `[]` | 节点列表 |
| `defaultExpandedIds` | `Array<string \| number>` | `[]` | 默认展开节点 id |

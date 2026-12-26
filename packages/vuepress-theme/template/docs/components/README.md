# 全部组件 (39)

使用 `@jinyia-ui/vuepress-theme-jinyia` 时，以下 39 个组件已默认全局注册，可在任意 Markdown 页面直接编写模板标签或配合 `<script setup>` 使用。

| 分类 | 数量 | 包含组件 | 文档链接 |
| --- | --- | --- | --- |
| 基础组件 | 7 | `YButton`、`YTabs`、`YBadge`、`YTag`、`YAvatar`、`YDivider`、`YKbd` | [查看文档](/components/elements.html) |
| 表单组件 | 10 | `YInput`、`YTextarea`、`YInputNumber`、`YPinInput`、`YRate`、`YFileDrop`、`YSelect`、`YSwitch`、`YCheckbox`、`YRadioGroup` | [查看文档](/components/forms.html) |
| 数据展示 | 10 | `YProgress`、`YAlert`、`YCard`、`YAccordion`、`YStat`、`YTable`、`YDescriptions`、`YTimeline`、`YSkeleton`、`YEmpty` | [查看文档](/components/data-display.html) |
| 导航组件 | 3 | `YBreadcrumb`、`YPagination`、`YSteps` | [查看文档](/components/navigation.html) |
| 弹窗与提示 | 6 | `YDialog`、`YDrawer`、`YPopover`、`YDropdown`、`YTooltip`、`YToastHost` | [查看文档](/components/overlays.html) |
| 页面布局 | 3 | `YAppShell`、`YDocsLayout`、`YAdminLayout` | [查看文档](/components/layouts.html) |

## 按需引入示例

在独立 Vue 3 应用中，可从 `@jinyia-ui/ui` 按需导入：

```js
import { YButton, YCard, YInput, YDocsLayout } from '@jinyia-ui/ui'
import '@jinyia-ui/ui/style.css'
```

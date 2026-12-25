export const componentGroups = [
  {
    key: 'basic',
    title: { en: 'Elements', zh: '基础组件' },
    items: [
      {
        slug: 'button',
        name: 'YButton',
        title: { en: 'Button', zh: '按钮' },
        group: { en: 'Elements', zh: '基础组件' },
        summary: {
          en: 'Everyday action button with five variants, three sizes, disabled, and loading states.',
          zh: '常用的操作按钮，带五种样式、三档尺寸，支持禁用和加载状态。',
        },
        props: [
          {
            name: 'variant',
            type: `'ink' | 'outline' | 'paper' | 'quiet' | 'danger'`,
            default: `'ink'`,
            desc: { en: 'Visual style. Also accepts primary, secondary, tonal, and text.', zh: '按钮外观，也兼容 primary、secondary、tonal 和 text。' },
          },
          {
            name: 'size',
            type: `'sm' | 'md' | 'lg'`,
            default: `'md'`,
            desc: { en: 'Button height and padding.', zh: '按钮的高度和内边距。' },
          },
          {
            name: 'type',
            type: `string`,
            default: `'button'`,
            desc: { en: 'Native HTML button type.', zh: '原生 button 的 type 属性。' },
          },
          {
            name: 'loading',
            type: `boolean`,
            default: `false`,
            desc: { en: 'Shows a spinner and blocks repeated clicks.', zh: '显示转圈动画，防止重复点击。' },
          },
          {
            name: 'disabled',
            type: `boolean`,
            default: `false`,
            desc: { en: 'Turns off click interaction.', zh: '禁用按钮。' },
          },
          {
            name: 'block',
            type: `boolean`,
            default: `false`,
            desc: { en: 'Stretches to match the parent width.', zh: '撑满父容器宽度。' },
          },
        ],
        events: [
          {
            name: 'click',
            payload: `MouseEvent`,
            desc: { en: 'Fired on click when enabled.', zh: '可用状态下点击时触发。' },
          },
        ],
        slots: [
          { name: 'default', desc: { en: 'Button label or content.', zh: '按钮文字或内容。' } },
        ],
      },
      {
        slug: 'tabs',
        name: 'YTabs',
        title: { en: 'Tabs', zh: '分段标签' },
        group: { en: 'Elements', zh: '基础组件' },
        summary: {
          en: 'Segmented switcher with a smooth white pill, disabled items, and keyboard navigation.',
          zh: '分段切换标签，带白色滑块，支持禁用项和方向键切换。',
        },
        props: [
          {
            name: 'modelValue',
            type: `string | number`,
            default: `—`,
            desc: { en: 'Active item value (works with v-model).', zh: '当前选中的 value，配合 v-model 使用。' },
          },
          {
            name: 'items',
            type: `Array<{ value, label, meta?, disabled? }>`,
            default: `—`,
            desc: { en: 'Tab list items.', zh: '选项数组。' },
          },
          {
            name: 'label',
            type: `string`,
            default: `'Tabs'`,
            desc: { en: 'Accessible label for the tablist.', zh: '无障碍阅读时使用的组名。' },
          },
        ],
        events: [
          {
            name: 'update:modelValue',
            payload: `string | number`,
            desc: { en: 'Updated when the user picks a tab.', zh: '切换选项时更新。' },
          },
          {
            name: 'change',
            payload: `string | number`,
            desc: { en: 'Fires after switching to another tab.', zh: '切换到新选项后触发。' },
          },
        ],
        slots: [
          { name: 'default', desc: { en: 'Shared panel content with { active }.', zh: '通用面板内容，可拿到 { active }。' } },
          { name: '[value]', desc: { en: 'Custom panel slot matched by item value.', zh: '按选项 value 单独写面板内容。' } },
        ],
      },
      {
        slug: 'badge',
        name: 'YBadge',
        title: { en: 'Badge', zh: '状态标签' },
        group: { en: 'Elements', zh: '基础组件' },
        summary: {
          en: 'Compact label for statuses and short tags in five muted colors.',
          zh: '用来标状态或短分类的标签，有五种柔和配色。',
        },
        props: [
          {
            name: 'tone',
            type: `'ink' | 'cinnabar' | 'moss' | 'ochre' | 'indigo'`,
            default: `'ink'`,
            desc: { en: 'Color tone. Also accepts neutral, danger, success, warning, and info.', zh: '颜色，也兼容 neutral、danger、success、warning 和 info。' },
          },
          {
            name: 'size',
            type: `'sm' | 'md'`,
            default: `'md'`,
            desc: { en: 'Compact or default padding.', zh: '小号或默认尺寸。' },
          },
        ],
        events: [],
        slots: [
          { name: 'default', desc: { en: 'Short label text.', zh: '标签文字。' } },
        ],
      },
    ],
  },
  {
    key: 'form',
    title: { en: 'Forms', zh: '表单组件' },
    items: [
      {
        slug: 'input',
        name: 'YInput',
        title: { en: 'Input', zh: '输入框' },
        group: { en: 'Forms', zh: '表单组件' },
        summary: {
          en: 'Clean text input with optional clear button, character counter, and validation message.',
          zh: '文本输入框，按需开启一键清空、字数统计和错误提示。',
        },
        props: [
          { name: 'modelValue', type: `string`, default: `''`, desc: { en: 'Current value (v-model).', zh: '当前输入内容。' } },
          { name: 'label', type: `string`, default: `''`, desc: { en: 'Field label shown above the input.', zh: '输入框上方的标题。' } },
          { name: 'placeholder', type: `string`, default: `''`, desc: { en: 'Placeholder text.', zh: '占位提示文字。' } },
          { name: 'hint', type: `string`, default: `''`, desc: { en: 'Helper text underneath.', zh: '底部的补充说明。' } },
          { name: 'error', type: `string`, default: `''`, desc: { en: 'Shows error styling and alert text.', zh: '显示红色报错样式和提示语。' } },
          { name: 'size', type: `'sm' | 'md'`, default: `'md'`, desc: { en: '38px or 46px height.', zh: '38px 或 46px 高度。' } },
          { name: 'maxlength', type: `number | string`, default: `undefined`, desc: { en: 'Maximum character length.', zh: '最多允许输入的字符数。' } },
          { name: 'clearable', type: `boolean`, default: `false`, desc: { en: 'Adds a clear button when non-empty.', zh: '有内容时显示清空按钮。' } },
          { name: 'showCount', type: `boolean`, default: `false`, desc: { en: 'Displays length / maxlength.', zh: '搭配 maxlength 显示字数。' } },
          { name: 'autofocus', type: `boolean`, default: `false`, desc: { en: 'Focuses automatically inside a dialog.', zh: '放在弹窗里时打开会自动聚焦。' } },
          { name: 'disabled', type: `boolean`, default: `false`, desc: { en: 'Disables editing.', zh: '禁用输入。' } },
          { name: 'required', type: `boolean`, default: `false`, desc: { en: 'Marks the label with an asterisk.', zh: '在标题旁标上星号。' } },
        ],
        events: [
          { name: 'update:modelValue', payload: `string`, desc: { en: 'Fires as the user types.', zh: '输入时更新。' } },
          { name: 'focus / blur', payload: `FocusEvent`, desc: { en: 'Fires on focus and blur.', zh: '聚焦或失焦时触发。' } },
          { name: 'enter', payload: `KeyboardEvent`, desc: { en: 'Fires on Enter key.', zh: '按回车键时触发。' } },
          { name: 'clear', payload: `—`, desc: { en: 'Fires after clicking clear.', zh: '点清空按钮后触发。' } },
        ],
        slots: [
          { name: 'prefix / suffix', desc: { en: 'Content placed inside the input ends.', zh: '输入框前后的附加内容。' } },
        ],
      },
      {
        slug: 'select',
        name: 'YSelect',
        title: { en: 'Select', zh: '下拉选择' },
        group: { en: 'Forms', zh: '表单组件' },
        summary: {
          en: 'Custom dropdown menu with keyboard navigation, disabled options, and optional helper notes.',
          zh: '下拉选择器，支持键盘上下选、禁用项和副标题备注。',
        },
        props: [
          { name: 'modelValue', type: `string | number`, default: `''`, desc: { en: 'Selected option value (v-model).', zh: '当前选中项的值。' } },
          { name: 'options', type: `Array<{ value, label, note?, disabled? }>`, default: `[]`, desc: { en: 'Menu options.', zh: '选项列表。' } },
          { name: 'label', type: `string`, default: `''`, desc: { en: 'Label above the control.', zh: '上方的标题。' } },
          { name: 'placeholder', type: `string`, default: `'请选择'`, desc: { en: 'Shown when nothing is selected.', zh: '没选任何项时的提示。' } },
          { name: 'hint / error', type: `string`, default: `''`, desc: { en: 'Helper note or error text.', zh: '补充说明或错误提示。' } },
          { name: 'size', type: `'sm' | 'md'`, default: `'md'`, desc: { en: '38px or 46px height.', zh: '38px 或 46px 高度。' } },
          { name: 'disabled', type: `boolean`, default: `false`, desc: { en: 'Disables opening the dropdown.', zh: '禁用下拉。' } },
        ],
        events: [
          { name: 'update:modelValue', payload: `string | number`, desc: { en: 'Updated on selection.', zh: '选定新项时更新。' } },
          { name: 'change', payload: `string | number`, desc: { en: 'Fires when the value changes.', zh: '值变化后触发。' } },
        ],
        slots: [],
      },
      {
        slug: 'switch',
        name: 'YSwitch',
        title: { en: 'Switch', zh: '开关' },
        group: { en: 'Forms', zh: '表单组件' },
        summary: {
          en: 'Pill toggle for on/off settings. Clicking the optional label toggles it too.',
          zh: '用来切换开关状态的胶囊控件，点旁边的文字同样能切。',
        },
        props: [
          { name: 'modelValue', type: `boolean`, default: `false`, desc: { en: 'Toggle state (v-model).', zh: '开关状态。' } },
          { name: 'label', type: `string`, default: `''`, desc: { en: 'Accessible label and optional visible text.', zh: '无障碍名称，也能显示在右侧。' } },
          { name: 'showLabel', type: `boolean`, default: `false`, desc: { en: 'Displays the label next to the switch.', zh: '是否把文字显示在开关旁边。' } },
          { name: 'size', type: `'sm' | 'md'`, default: `'md'`, desc: { en: '40×24 or 48×29 pill.', zh: '小号 40×24 或标准 48×29。' } },
          { name: 'disabled', type: `boolean`, default: `false`, desc: { en: 'Turns off interaction.', zh: '禁用切换。' } },
        ],
        events: [
          { name: 'update:modelValue', payload: `boolean`, desc: { en: 'Updated on toggle.', zh: '切换时更新。' } },
          { name: 'change', payload: `boolean`, desc: { en: 'Fires after toggling.', zh: '切换后触发。' } },
        ],
        slots: [],
      },
      {
        slug: 'checkbox',
        name: 'YCheckbox',
        title: { en: 'Checkbox', zh: '复选框' },
        group: { en: 'Forms', zh: '表单组件' },
        summary: {
          en: 'Rounded checkbox with title, optional description, and full-row click target.',
          zh: '圆角复选框，能带标题和补充说明，整行都能点。',
        },
        props: [
          { name: 'modelValue', type: `boolean`, default: `false`, desc: { en: 'Checked state (v-model).', zh: '勾选状态。' } },
          { name: 'label', type: `string`, default: `''`, desc: { en: 'Primary label text.', zh: '主标题文字。' } },
          { name: 'description', type: `string`, default: `''`, desc: { en: 'Secondary text below the label.', zh: '下方的补充说明。' } },
          { name: 'disabled', type: `boolean`, default: `false`, desc: { en: 'Disables checking.', zh: '禁用勾选。' } },
        ],
        events: [
          { name: 'update:modelValue', payload: `boolean`, desc: { en: 'Updated when toggled.', zh: '勾选变化时更新。' } },
          { name: 'change', payload: `boolean`, desc: { en: 'Fires after changing.', zh: '状态变化后触发。' } },
        ],
        slots: [
          { name: 'default', desc: { en: 'Custom label markup.', zh: '自定义标签内容。' } },
        ],
      },
    ],
  },
  {
    key: 'display',
    title: { en: 'Data Display', zh: '数据展示' },
    items: [
      {
        slug: 'progress',
        name: 'YProgress',
        title: { en: 'Progress', zh: '进度条' },
        group: { en: 'Data Display', zh: '数据展示' },
        summary: {
          en: 'Bar or ring progress indicator clamped safely between 0 and 100.',
          zh: '支持横条和圆环两种样式，数值会自动限制在 0 到 100 之间。',
        },
        props: [
          { name: 'value', type: `number`, default: `0`, desc: { en: 'Percentage from 0 to 100.', zh: '进度百分比（0–100）。' } },
          { name: 'variant', type: `'bar' | 'ring'`, default: `'bar'`, desc: { en: 'Linear bar or circular ring.', zh: '横条或圆环。' } },
          { name: 'tone', type: `'accent' | 'success' | 'warning' | 'danger'`, default: `'accent'`, desc: { en: 'Indicator color.', zh: '填充颜色。' } },
          { name: 'label', type: `string`, default: `''`, desc: { en: 'Text above bar or aria-label.', zh: '横条左侧的文字或无障碍名。' } },
          { name: 'sublabel', type: `string`, default: `''`, desc: { en: 'Small text inside the ring.', zh: '圆环数字下面的小字。' } },
          { name: 'size', type: `number`, default: `108`, desc: { en: 'Ring diameter in pixels.', zh: '圆环直径（px）。' } },
          { name: 'showValue', type: `boolean`, default: `true`, desc: { en: 'Shows or hides the percentage.', zh: '是否显示百分比。' } },
          { name: 'interactive', type: `boolean`, default: `true`, desc: { en: 'Allows dragging and arrow keys in bar mode.', zh: '横条模式下允许拖动和方向键调节。' } },
        ],
        events: [
          { name: 'update:value', payload: `number`, desc: { en: 'Emitted continuously while dragging.', zh: '拖动过程中实时更新。' } },
          { name: 'change', payload: `number`, desc: { en: 'Emitted after drag ends or key step.', zh: '松手或按键调整后触发。' } },
        ],
        slots: [],
      },
      {
        slug: 'alert',
        name: 'YAlert',
        title: { en: 'Alert', zh: '提示条' },
        group: { en: 'Data Display', zh: '数据展示' },
        summary: {
          en: 'Softly tinted callout banner for notices, warnings, and form feedback.',
          zh: '颜色柔和的内联提示条，用来放提醒、警告或结果反馈。',
        },
        props: [
          { name: 'tone', type: `'info' | 'success' | 'warning' | 'danger' | 'neutral'`, default: `'info'`, desc: { en: 'Semantic color palette.', zh: '提示色调。' } },
          { name: 'title', type: `string`, default: `''`, desc: { en: 'Optional bold heading.', zh: '可选的加粗标题。' } },
          { name: 'compact', type: `boolean`, default: `false`, desc: { en: 'Tighter spacing for inline slots.', zh: '更紧凑的内边距。' } },
          { name: 'closable', type: `boolean`, default: `false`, desc: { en: 'Adds a dismiss button.', zh: '允许手动关掉。' } },
        ],
        events: [
          { name: 'close', payload: `—`, desc: { en: 'Fires when dismissed.', zh: '关闭后触发。' } },
        ],
        slots: [
          { name: 'default', desc: { en: 'Banner body text.', zh: '提示正文。' } },
        ],
      },
      {
        slug: 'empty',
        name: 'YEmpty',
        title: { en: 'Empty', zh: '空状态' },
        group: { en: 'Data Display', zh: '数据展示' },
        summary: {
          en: 'Simple placeholder when a list or search comes back empty.',
          zh: '列表没数据或搜不到结果时用的占位提示。',
        },
        props: [
          { name: 'title', type: `string`, default: `'暂无内容'`, desc: { en: 'Main message.', zh: '主标题。' } },
          { name: 'description', type: `string`, default: `''`, desc: { en: 'Short guidance text.', zh: '补充说明。' } },
          { name: 'compact', type: `boolean`, default: `false`, desc: { en: 'Card-friendly compact box.', zh: '适合放卡片里的紧凑样式。' } },
        ],
        events: [],
        slots: [
          { name: 'action', desc: { en: 'Buttons placed beneath the message.', zh: '文字下面的操作按钮。' } },
        ],
      },
    ],
  },
  {
    key: 'feedback',
    title: { en: 'Overlays', zh: '弹窗与提示' },
    items: [
      {
        slug: 'dialog',
        name: 'YDialog',
        title: { en: 'Dialog', zh: '弹窗' },
        group: { en: 'Overlays', zh: '弹窗与提示' },
        summary: {
          en: 'Modal dialog with focus trap, Escape handling, nested scroll lock, and mobile bottom sheet.',
          zh: '对话框，管好了焦点锁定、Esc 关闭、多层滚动锁，手机端自动贴底弹出。',
        },
        props: [
          { name: 'modelValue', type: `boolean`, default: `false`, desc: { en: 'Open state (v-model).', zh: '打开或关闭状态。' } },
          { name: 'title', type: `string`, default: `''`, desc: { en: 'Header title.', zh: '弹窗标题。' } },
          { name: 'eyebrow', type: `string`, default: `''`, desc: { en: 'Optional small tag above title.', zh: '标题上面的小标签。' } },
          { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, desc: { en: 'Width presets (400 / 520 / 680px).', zh: '宽度预设（400 / 520 / 680px）。' } },
          { name: 'closeOnOverlay', type: `boolean`, default: `true`, desc: { en: 'Closes when clicking outside.', zh: '点遮罩层可以关闭。' } },
          { name: 'closeOnEsc', type: `boolean`, default: `true`, desc: { en: 'Closes on Escape key.', zh: '按 Esc 键可以关闭。' } },
          { name: 'showClose', type: `boolean`, default: `true`, desc: { en: 'Shows the top-right close button.', zh: '显示右上角关闭按钮。' } },
        ],
        events: [
          { name: 'update:modelValue', payload: `boolean`, desc: { en: 'Updated on open/close.', zh: '开关状态变化时触发。' } },
          { name: 'opened / closed', payload: `—`, desc: { en: 'Lifecycle callbacks.', zh: '打开或关闭完成后通知。' } },
        ],
        slots: [
          { name: 'default', desc: { en: 'Body content.', zh: '正文区域。' } },
          { name: 'footer', desc: { en: 'Action buttons row.', zh: '底部按钮区域。' } },
        ],
      },
      {
        slug: 'toast',
        name: 'YToastHost',
        title: { en: 'Toast', zh: '消息提示' },
        group: { en: 'Overlays', zh: '弹窗与提示' },
        summary: {
          en: 'Dark bottom stack showing up to 4 notifications. Hover or focus pauses the timer.',
          zh: '屏幕底部的深色提示卡片，最多留 4 条，鼠标停上去会暂停倒计时。',
        },
        props: [
          { name: 'title', type: `string`, default: `'Notice'`, desc: { en: 'pushToast option: heading.', zh: 'pushToast 参数：标题。' } },
          { name: 'message', type: `string`, default: `''`, desc: { en: 'pushToast option: body text.', zh: 'pushToast 参数：内容。' } },
          { name: 'tone', type: `'ink' | 'info' | 'success' | 'warning' | 'danger'`, default: `'ink'`, desc: { en: 'pushToast option: status color.', zh: 'pushToast 参数：颜色类型。' } },
          { name: 'duration', type: `number`, default: `4200`, desc: { en: 'Auto-dismiss delay in ms (0 stays open).', zh: '自动关闭毫秒数，传 0 就不自动关。' } },
        ],
        events: [],
        slots: [],
      },
    ],
  },
]

export const allComponents = componentGroups.flatMap((group) => group.items)

export function findComponentBySlug(slug) {
  return allComponents.find((item) => item.slug === slug) || allComponents[0]
}

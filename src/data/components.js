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
          { name: 'variant', type: `'ink' | 'outline' | 'paper' | 'quiet' | 'danger'`, default: `'ink'`, desc: { en: 'Visual style. Also accepts primary, secondary, tonal, and text.', zh: '按钮外观，也兼容 primary、secondary、tonal 和 text。' } },
          { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, desc: { en: 'Button height and padding.', zh: '按钮的高度和内边距。' } },
          { name: 'type', type: `string`, default: `'button'`, desc: { en: 'Native HTML button type.', zh: '原生 button 的 type 属性。' } },
          { name: 'loading', type: `boolean`, default: `false`, desc: { en: 'Shows a spinner and blocks repeated clicks.', zh: '显示转圈动画，防止重复点击。' } },
          { name: 'disabled', type: `boolean`, default: `false`, desc: { en: 'Turns off click interaction.', zh: '禁用按钮。' } },
          { name: 'block', type: `boolean`, default: `false`, desc: { en: 'Stretches to match the parent width.', zh: '撑满父容器宽度。' } },
        ],
        events: [{ name: 'click', payload: `MouseEvent`, desc: { en: 'Fired on click when enabled.', zh: '可用状态下点击时触发。' } }],
        slots: [{ name: 'default', desc: { en: 'Button label or content.', zh: '按钮文字或内容。' } }],
      },
      {
        slug: 'tabs',
        name: 'YTabs',
        title: { en: 'Tabs', zh: '分段标签' },
        group: { en: 'Elements', zh: '基础组件' },
        summary: {
          en: 'Segmented switcher with smooth sliding pill, disabled items, and keyboard navigation.',
          zh: '分段切换标签，白色滑块带连贯滑动动画，支持禁用项和方向键切换。',
        },
        props: [
          { name: 'modelValue', type: `string | number`, default: `—`, desc: { en: 'Active item value (works with v-model).', zh: '当前选中的 value，配合 v-model 使用。' } },
          { name: 'items', type: `Array<{ value, label, meta?, disabled? }>`, default: `—`, desc: { en: 'Tab list items.', zh: '选项数组。' } },
          { name: 'label', type: `string`, default: `'Tabs'`, desc: { en: 'Accessible label for the tablist.', zh: '无障碍阅读时使用的组名。' } },
        ],
        events: [
          { name: 'update:modelValue', payload: `string | number`, desc: { en: 'Updated when the user picks a tab.', zh: '切换选项时更新。' } },
          { name: 'change', payload: `string | number`, desc: { en: 'Fires after switching to another tab.', zh: '切换到新选项后触发。' } },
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
          { name: 'tone', type: `'ink' | 'cinnabar' | 'moss' | 'ochre' | 'indigo'`, default: `'ink'`, desc: { en: 'Color tone. Also accepts neutral, danger, success, warning, and info.', zh: '颜色，也兼容 neutral、danger、success、warning 和 info。' } },
          { name: 'size', type: `'sm' | 'md'`, default: `'md'`, desc: { en: 'Compact or default padding.', zh: '小号或默认尺寸。' } },
        ],
        events: [],
        slots: [{ name: 'default', desc: { en: 'Short label text.', zh: '标签文字。' } }],
      },
      {
        slug: 'tag',
        name: 'YTag',
        title: { en: 'Tag', zh: '标签芯片' },
        group: { en: 'Elements', zh: '基础组件' },
        summary: {
          en: 'Rounded chip for filters, keywords, and removable selections.',
          zh: '圆角标签，适合放筛选条件、关键词或可删掉的已选项。',
        },
        props: [
          { name: 'tone', type: `'info' | 'success' | 'warning' | 'danger' | 'neutral'`, default: `'info'`, desc: { en: 'Color variant.', zh: '配色方案。' } },
          { name: 'size', type: `'sm' | 'md'`, default: `'md'`, desc: { en: 'Height and font scale.', zh: '尺寸大小。' } },
          { name: 'closable', type: `boolean`, default: `false`, desc: { en: 'Shows a remove button on the right.', zh: '在右侧显示关闭按钮。' } },
        ],
        events: [{ name: 'close', payload: `—`, desc: { en: 'Fired when the close button is clicked.', zh: '点击关闭按钮时触发。' } }],
        slots: [{ name: 'default', desc: { en: 'Tag label text.', zh: '标签文字。' } }],
      },
      {
        slug: 'avatar',
        name: 'YAvatar',
        title: { en: 'Avatar', zh: '头像' },
        group: { en: 'Elements', zh: '基础组件' },
        summary: {
          en: 'User avatar with image support and automatic initials fallback.',
          zh: '用户头像，有图显示图片，没图或加载失败时自动显示名字首字母。',
        },
        props: [
          { name: 'src', type: `string`, default: `''`, desc: { en: 'Image URL.', zh: '图片地址。' } },
          { name: 'name', type: `string`, default: `''`, desc: { en: 'Used to generate fallback initials.', zh: '用于生成兜底首字母。' } },
          { name: 'alt', type: `string`, default: `''`, desc: { en: 'Image alt text.', zh: '图片说明文字。' } },
          { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, desc: { en: '32px, 40px, or 48px.', zh: '32px、40px 或 48px。' } },
          { name: 'shape', type: `'circle' | 'rounded'`, default: `'circle'`, desc: { en: 'Circular or rounded square.', zh: '圆形或圆角矩形。' } },
        ],
        events: [],
        slots: [],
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
        slots: [{ name: 'prefix / suffix', desc: { en: 'Content placed inside the input ends.', zh: '输入框前后的附加内容。' } }],
      },
      {
        slug: 'textarea',
        name: 'YTextarea',
        title: { en: 'Textarea', zh: '多行文本' },
        group: { en: 'Forms', zh: '表单组件' },
        summary: {
          en: 'Multi-line text field matching YInput styling, with counter and validation state.',
          zh: '多行文本框，外观和 YInput 一致，支持字数统计和报错提示。',
        },
        props: [
          { name: 'modelValue', type: `string`, default: `''`, desc: { en: 'Text value (v-model).', zh: '当前文本内容。' } },
          { name: 'label', type: `string`, default: `''`, desc: { en: 'Field label.', zh: '上方标题。' } },
          { name: 'rows', type: `number`, default: `3`, desc: { en: 'Initial visible rows.', zh: '默认可见行数。' } },
          { name: 'maxlength', type: `number | string`, default: `undefined`, desc: { en: 'Max characters allowed.', zh: '最大字符数。' } },
          { name: 'showCount', type: `boolean`, default: `false`, desc: { en: 'Shows length / maxlength.', zh: '显示当前字数和上限。' } },
          { name: 'hint / error', type: `string`, default: `''`, desc: { en: 'Helper note or error text.', zh: '说明文字或错误提示。' } },
          { name: 'disabled', type: `boolean`, default: `false`, desc: { en: 'Disables editing.', zh: '禁用编辑。' } },
        ],
        events: [{ name: 'update:modelValue', payload: `string`, desc: { en: 'Updated as text changes.', zh: '输入变化时更新。' } }],
        slots: [],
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
        slots: [{ name: 'default', desc: { en: 'Custom label markup.', zh: '自定义标签内容。' } }],
      },
      {
        slug: 'radio',
        name: 'YRadioGroup',
        title: { en: 'Radio Group', zh: '单选框组' },
        group: { en: 'Forms', zh: '表单组件' },
        summary: {
          en: 'Single-choice group supporting vertical or horizontal layouts and option notes.',
          zh: '单选框组，支持竖排和横排，每个选项都能带一句说明。',
        },
        props: [
          { name: 'modelValue', type: `string | number`, default: `''`, desc: { en: 'Selected value (v-model).', zh: '当前选中的值。' } },
          { name: 'options', type: `Array<{ value, label, note?, disabled? }>`, default: `[]`, desc: { en: 'Radio choices.', zh: '选项列表。' } },
          { name: 'label', type: `string`, default: `''`, desc: { en: 'Group legend label.', zh: '分组标题。' } },
          { name: 'direction', type: `'vertical' | 'horizontal'`, default: `'vertical'`, desc: { en: 'Layout direction.', zh: '排列方向。' } },
          { name: 'disabled', type: `boolean`, default: `false`, desc: { en: 'Disables all items.', zh: '禁用整组。' } },
        ],
        events: [
          { name: 'update:modelValue', payload: `string | number`, desc: { en: 'Updated on change.', zh: '选择变化时更新。' } },
          { name: 'change', payload: `string | number`, desc: { en: 'Fires after selection.', zh: '选中新项后触发。' } },
        ],
        slots: [],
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
          en: 'Interactive capsule slider or circular ring clamped between 0 and 100.',
          zh: '支持可拖动的粗胶囊滑块和圆环两种样式，数值自动限制在 0 到 100 之间。',
        },
        props: [
          { name: 'value', type: `number`, default: `0`, desc: { en: 'Percentage from 0 to 100.', zh: '进度百分比（0–100）。' } },
          { name: 'variant', type: `'bar' | 'ring'`, default: `'bar'`, desc: { en: 'Capsule slider or circular ring.', zh: '胶囊滑块或圆环。' } },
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
        events: [{ name: 'close', payload: `—`, desc: { en: 'Fires when dismissed.', zh: '关闭后触发。' } }],
        slots: [{ name: 'default', desc: { en: 'Banner body text.', zh: '提示正文。' } }],
      },
      {
        slug: 'card',
        name: 'YCard',
        title: { en: 'Card', zh: '卡片' },
        group: { en: 'Data Display', zh: '数据展示' },
        summary: {
          en: 'Structured container with optional header, extra action slot, and footer.',
          zh: '带标题、右侧操作区和底部栏的通用卡片容器。',
        },
        props: [
          { name: 'title', type: `string`, default: `''`, desc: { en: 'Card heading.', zh: '卡片标题。' } },
          { name: 'subtitle', type: `string`, default: `''`, desc: { en: 'Secondary description.', zh: '副标题说明。' } },
          { name: 'padding', type: `'sm' | 'md' | 'lg'`, default: `'md'`, desc: { en: 'Inner spacing scale.', zh: '内边距大小。' } },
          { name: 'hoverable', type: `boolean`, default: `false`, desc: { en: 'Highlights border on hover.', zh: '鼠标悬停时高亮边框。' } },
        ],
        events: [],
        slots: [
          { name: 'header / extra', desc: { en: 'Custom header and top-right controls.', zh: '自定义头部和右上角操作。' } },
          { name: 'default / footer', desc: { en: 'Main body and footer actions.', zh: '正文和底部栏。' } },
        ],
      },
      {
        slug: 'accordion',
        name: 'YAccordion',
        title: { en: 'Accordion', zh: '折叠面板' },
        group: { en: 'Data Display', zh: '数据展示' },
        summary: {
          en: 'Expandable sections for FAQs, settings, and progressive disclosure.',
          zh: '可展开收起的折叠面板，适合常见问题或分步设置。',
        },
        props: [
          { name: 'modelValue', type: `string | string[]`, default: `''`, desc: { en: 'Open item value(s).', zh: '当前展开项的 value（多选时为数组）。' } },
          { name: 'items', type: `Array<{ value, title, content }>`, default: `[]`, desc: { en: 'Panel items.', zh: '面板数据。' } },
          { name: 'multiple', type: `boolean`, default: `false`, desc: { en: 'Allow opening multiple panels at once.', zh: '是否允许同时展开多项。' } },
        ],
        events: [
          { name: 'update:modelValue', payload: `string | string[]`, desc: { en: 'Updated when toggled.', zh: '展开或收起时更新。' } },
          { name: 'change', payload: `string | string[]`, desc: { en: 'Fires after change.', zh: '切换完成后触发。' } },
        ],
        slots: [{ name: '[value]', desc: { en: 'Custom content for a panel item.', zh: '按项 value 自定义展开内容。' } }],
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
        slots: [{ name: 'action', desc: { en: 'Buttons placed beneath the message.', zh: '文字下面的操作按钮。' } }],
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

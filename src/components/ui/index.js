import { withInstall } from './withInstall'
import Accordion from './YAccordion.vue'
import Alert from './YAlert.vue'
import Avatar from './YAvatar.vue'
import Badge from './YBadge.vue'
import Button from './YButton.vue'
import Card from './YCard.vue'
import Checkbox from './YCheckbox.vue'
import Dialog from './YDialog.vue'
import Empty from './YEmpty.vue'
import Input from './YInput.vue'
import Progress from './YProgress.vue'
import RadioGroup from './YRadioGroup.vue'
import Select from './YSelect.vue'
import Switch from './YSwitch.vue'
import Tabs from './YTabs.vue'
import Tag from './YTag.vue'
import Textarea from './YTextarea.vue'
import ToastHost from './YToastHost.vue'

export { useAppearance } from '@/composables/useAppearance'
export { useToast, pushToast, dismissToast, clearToasts } from '@/composables/useToast'

export const YAccordion = /* @__PURE__ */ withInstall(Accordion)
export const YAlert = /* @__PURE__ */ withInstall(Alert)
export const YAvatar = /* @__PURE__ */ withInstall(Avatar)
export const YBadge = /* @__PURE__ */ withInstall(Badge)
export const YButton = /* @__PURE__ */ withInstall(Button)
export const YCard = /* @__PURE__ */ withInstall(Card)
export const YCheckbox = /* @__PURE__ */ withInstall(Checkbox)
export const YDialog = /* @__PURE__ */ withInstall(Dialog)
export const YEmpty = /* @__PURE__ */ withInstall(Empty)
export const YInput = /* @__PURE__ */ withInstall(Input)
export const YProgress = /* @__PURE__ */ withInstall(Progress)
export const YRadioGroup = /* @__PURE__ */ withInstall(RadioGroup)
export const YSelect = /* @__PURE__ */ withInstall(Select)
export const YSwitch = /* @__PURE__ */ withInstall(Switch)
export const YTabs = /* @__PURE__ */ withInstall(Tabs)
export const YTag = /* @__PURE__ */ withInstall(Tag)
export const YTextarea = /* @__PURE__ */ withInstall(Textarea)
export const YToastHost = /* @__PURE__ */ withInstall(ToastHost)

const components = [
  YAccordion,
  YAlert,
  YAvatar,
  YBadge,
  YButton,
  YCard,
  YCheckbox,
  YDialog,
  YEmpty,
  YInput,
  YProgress,
  YRadioGroup,
  YSelect,
  YSwitch,
  YTabs,
  YTag,
  YTextarea,
  YToastHost,
]

const JinyiaUI = {
  name: 'JinyiaUI',
  version: '0.3.0',
  install(app) {
    components.forEach((component) => app.use(component))
  },
}

export default JinyiaUI

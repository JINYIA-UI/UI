import { withInstall } from './withInstall'
import Alert from './YAlert.vue'
import Badge from './YBadge.vue'
import Button from './YButton.vue'
import Checkbox from './YCheckbox.vue'
import Dialog from './YDialog.vue'
import Empty from './YEmpty.vue'
import Input from './YInput.vue'
import Progress from './YProgress.vue'
import Select from './YSelect.vue'
import Switch from './YSwitch.vue'
import Tabs from './YTabs.vue'
import ToastHost from './YToastHost.vue'

export { useAppearance } from '@/composables/useAppearance'
export { useToast, pushToast, dismissToast, clearToasts } from '@/composables/useToast'

export const YAlert = /* @__PURE__ */ withInstall(Alert)
export const YBadge = /* @__PURE__ */ withInstall(Badge)
export const YButton = /* @__PURE__ */ withInstall(Button)
export const YCheckbox = /* @__PURE__ */ withInstall(Checkbox)
export const YDialog = /* @__PURE__ */ withInstall(Dialog)
export const YEmpty = /* @__PURE__ */ withInstall(Empty)
export const YInput = /* @__PURE__ */ withInstall(Input)
export const YProgress = /* @__PURE__ */ withInstall(Progress)
export const YSelect = /* @__PURE__ */ withInstall(Select)
export const YSwitch = /* @__PURE__ */ withInstall(Switch)
export const YTabs = /* @__PURE__ */ withInstall(Tabs)
export const YToastHost = /* @__PURE__ */ withInstall(ToastHost)

const components = [
  YAlert,
  YBadge,
  YButton,
  YCheckbox,
  YDialog,
  YEmpty,
  YInput,
  YProgress,
  YSelect,
  YSwitch,
  YTabs,
  YToastHost,
]

const JinyiaUI = {
  name: 'JinyiaUI',
  version: '0.2.0',
  install(app) {
    components.forEach((component) => app.use(component))
  },
}

export default JinyiaUI

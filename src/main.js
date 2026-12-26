import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import JinyiaUI from '@/components/ui'
import { initAppearance } from '@/composables/useAppearance'
import { initLocale } from '@/composables/useLocale'
import '@/styles/tokens.css'
import './styles/base.css'
import '@/styles/motion.css'

initAppearance()
initLocale()

createApp(App).use(JinyiaUI).use(router).mount('#app')

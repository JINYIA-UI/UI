import { ref } from 'vue'

const STORAGE_KEY = 'jinyia-ui-locale-v1'
const VALID_LOCALES = ['en', 'zh']

export const locale = ref('en')

let initialized = false

function applyLang() {
  if (typeof document === 'undefined') return
  document.documentElement.lang = locale.value === 'zh' ? 'zh-CN' : 'en'
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, locale.value)
  } catch {
    // Ignore storage errors
  }
}

function onStorage(event) {
  if (event.key !== STORAGE_KEY || !event.newValue) return
  if (VALID_LOCALES.includes(event.newValue) && event.newValue !== locale.value) {
    locale.value = event.newValue
    applyLang()
  }
}

export function initLocale() {
  if (initialized) return
  initialized = true

  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && VALID_LOCALES.includes(saved)) {
      locale.value = saved
    }
  } catch {
    // Default to English
  }

  applyLang()

  if (typeof window !== 'undefined') {
    window.addEventListener('storage', onStorage)
  }
}

export function setLocale(next) {
  if (!VALID_LOCALES.includes(next) || next === locale.value) return false
  locale.value = next
  applyLang()
  persist()
  return true
}

export function toggleLocale() {
  const next = locale.value === 'en' ? 'zh' : 'en'
  setLocale(next)
  return next
}

export function t(en, zh) {
  return locale.value === 'zh' ? zh : en
}

export function useLocale() {
  return { locale, setLocale, toggleLocale, t }
}

import { ref } from 'vue'

const STORAGE_KEY = 'jinyia-ui-appearance-v1'
const LEGACY_STORAGE_KEY = 'folio-appearance-v1'
const VALID_THEMES = ['paper', 'night']

export const theme = ref('paper')

let initialized = false

function apply() {
  if (typeof document === 'undefined') return
  const dataset = document.documentElement.dataset
  dataset.theme = theme.value

  const themeMeta = document.querySelector('meta[name="theme-color"]')
  if (themeMeta) {
    themeMeta.setAttribute('content', theme.value === 'night' ? '#0f141e' : '#f5f8fd')
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme: theme.value }))
  } catch {
    // 浏览器禁用存储时，主题偏好仅保留在当前会话中。
  }
}

function readSavedTheme() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY)
    const saved = JSON.parse(raw || 'null')
    if (saved && VALID_THEMES.includes(saved.theme)) return saved.theme
  } catch {
    // 忽略异常存储值
  }
  return null
}

function onStorage(event) {
  if (event.key !== STORAGE_KEY || !event.newValue) return
  try {
    const saved = JSON.parse(event.newValue)
    if (saved && VALID_THEMES.includes(saved.theme) && saved.theme !== theme.value) {
      theme.value = saved.theme
      apply()
    }
  } catch {
    // 忽略异常存储值
  }
}

export function initAppearance() {
  if (initialized) return
  initialized = true

  const savedTheme = readSavedTheme()
  if (savedTheme) theme.value = savedTheme

  apply()

  if (typeof window !== 'undefined') {
    window.addEventListener('storage', onStorage)
  }
}

export function setTheme(next) {
  if (!VALID_THEMES.includes(next) || next === theme.value) return false

  theme.value = next
  apply()
  persist()
  return true
}

export function toggleTheme() {
  const next = theme.value === 'paper' ? 'night' : 'paper'
  setTheme(next)
  return next
}

export function useAppearance() {
  return {
    theme,
    setTheme,
    toggleTheme,
  }
}

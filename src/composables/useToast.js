import { reactive } from 'vue'

export const toasts = reactive([])

let sequence = 0
const timers = new Map()

const TONE_MAP = {
  ink: 'ink',
  default: 'ink',
  neutral: 'ink',
  moss: 'moss',
  success: 'moss',
  ochre: 'ochre',
  warning: 'ochre',
  cinnabar: 'cinnabar',
  danger: 'cinnabar',
  error: 'cinnabar',
  indigo: 'indigo',
  primary: 'indigo',
  info: 'indigo',
}

const EYEBROW_MAP = {
  ink: '提示',
  moss: '成功',
  ochre: '警告',
  cinnabar: '错误',
  indigo: '信息',
}

function normalizeTone(tone) {
  return TONE_MAP[tone] || 'ink'
}

function findToast(id) {
  return toasts.find((item) => item.id === id)
}

function clearTimer(id) {
  const timer = timers.get(id)
  if (!timer) return
  clearTimeout(timer)
  timers.delete(id)
}

function scheduleDismiss(id, delay) {
  const toast = findToast(id)
  if (!toast || delay <= 0) return

  clearTimer(id)
  toast.startedAt = Date.now()
  timers.set(
    id,
    setTimeout(() => dismissToast(id), delay),
  )
}

export function dismissToast(id) {
  clearTimer(id)

  const index = toasts.findIndex((item) => item.id === id)
  if (index !== -1) toasts.splice(index, 1)
}

export function clearToasts() {
  for (const timer of timers.values()) {
    clearTimeout(timer)
  }
  timers.clear()
  toasts.splice(0, toasts.length)
}

export function pauseToast(id) {
  const toast = findToast(id)
  if (!toast || toast.duration <= 0 || toast.paused) return

  clearTimer(id)

  const elapsed = Date.now() - toast.startedAt
  const remaining = Math.max(0, toast.remaining - elapsed)
  toast.remaining = remaining

  if (remaining === 0) {
    dismissToast(id)
    return
  }

  toast.paused = true
}

export function resumeToast(id) {
  const toast = findToast(id)
  if (!toast || toast.duration <= 0 || !toast.paused) return

  toast.paused = false

  if (toast.remaining <= 0) {
    dismissToast(id)
    return
  }

  scheduleDismiss(id, toast.remaining)
}

export function pushToast({
  title = '操作提示',
  message = '',
  eyebrow,
  tone = 'ink',
  duration = 4200,
} = {}) {
  const id = ++sequence
  const resolvedTone = normalizeTone(tone)
  const resolvedEyebrow = eyebrow || EYEBROW_MAP[resolvedTone] || '提示'
  const safeDuration = Number.isFinite(Number(duration)) ? Math.max(0, Number(duration)) : 4200

  toasts.unshift({
    id,
    title,
    message,
    eyebrow: resolvedEyebrow,
    tone: resolvedTone,
    duration: safeDuration,
    remaining: safeDuration,
    startedAt: Date.now(),
    paused: false,
  })

  while (toasts.length > 4) {
    dismissToast(toasts[toasts.length - 1].id)
  }

  if (safeDuration > 0) {
    scheduleDismiss(id, safeDuration)
  }

  return id
}

export function demoToast(message, options = {}) {
  return pushToast({ title: '操作提示', message, tone: 'ink', ...options })
}

export function useToast() {
  return { toasts, pushToast, dismissToast, clearToasts, pauseToast, resumeToast, demoToast }
}

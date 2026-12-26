<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { YButton } from '@/components/ui'
import EditOnGithub from '@/components/EditOnGithub.vue'
import { useAppearance } from '@/composables/useAppearance'
import { useLocale } from '@/composables/useLocale'
import { pushToast } from '@/composables/useToast'
import { copyText } from '@/lib/clipboard'

const { theme, setTheme } = useAppearance()
const { locale, t } = useLocale()

const themes = computed(() => [
  { value: 'paper', name: t('Light', '浅色'), note: t('Default light theme', '默认浅色') },
  { value: 'night', name: t('Dark', '深色'), note: t('Default dark theme', '默认深色') },
])

const colorTokens = computed(() => [
  { name: t('Background', '页面背景'), token: '--bg' },
  { name: t('Surface', '卡片表面'), token: '--surface' },
  { name: t('Muted surface', '次级表面'), token: '--surface-2' },
  { name: t('Tencent Blue', '腾讯蓝'), token: '--accent' },
  { name: t('Text', '主文字'), token: '--text' },
  { name: t('Secondary text', '次文字'), token: '--text-2' },
  { name: t('Success', '成功'), token: '--green' },
  { name: t('Warning', '警告'), token: '--amber' },
  { name: t('Danger', '危险'), token: '--red' },
  { name: 'Border', token: '--border', zh: '边框' },
])

const radii = computed(() => [
  { label: t('Card', '卡片'), value: '24px', radius: '24px' },
  { label: t('Input', '输入框'), value: '14px', radius: '14px' },
  { label: t('Button', '按钮'), value: '10px', radius: '10px' },
  { label: t('Badge', '标签'), value: '8px', radius: '8px' },
  { label: t('Switch', '开关'), value: '999px', radius: '999px' },
])

const resolvedValues = ref({})

function readComputedTokens() {
  if (typeof window === 'undefined') return
  const styles = getComputedStyle(document.documentElement)
  const map = {}
  for (const item of colorTokens.value) {
    map[item.token] = styles.getPropertyValue(item.token).trim()
  }
  resolvedValues.value = map
}

watch(theme, () => nextTick(readComputedTokens))
onMounted(readComputedTokens)

function chooseTheme(value, name) {
  if (!setTheme(value)) return
  pushToast({
    title: t(`${name} mode`, `已切换为${name}`),
    tone: value === 'night' ? 'info' : 'ink',
    duration: 2000,
  })
}

async function copyToken(token) {
  const value = `var(${token})`
  const ok = await copyText(value)
  pushToast({
    title: ok ? t('Copied', '已复制') : t('Copy failed', '复制失败'),
    message: ok ? `${value}  ${resolvedValues.value[token] || ''}` : '',
    tone: ok ? 'success' : 'warning',
    duration: 2000,
  })
}

async function copyThemeVariables() {
  const lines = colorTokens.value.map(
    (item) => `  ${item.token}: ${resolvedValues.value[item.token] || ''};`,
  )
  const ok = await copyText(`:root {\n${lines.join('\n')}\n}`)
  pushToast({
    title: ok ? t('Copied all variables', '已复制全部变量') : t('Copy failed', '复制失败'),
    tone: ok ? 'success' : 'warning',
    duration: 2000,
  })
}
</script>

<template>
  <div class="container theme-page">
    <header class="theme-head">
      <h1>{{ t('Theme', '主题') }}</h1>
      <p>{{ t('CSS variables for colors and border radius.', '通过 CSS 变量配置配色和圆角。') }}</p>
    </header>

    <section class="card block" aria-labelledby="theme-title">
      <h2 id="theme-title" class="section-title">{{ t('Appearance', '外观模式') }}</h2>

      <div class="theme-options" role="group" :aria-label="t('Theme options', '主题选项')">
        <button
          v-for="option in themes"
          :key="option.value"
          type="button"
          class="theme-option"
          :class="{ 'is-active': theme === option.value }"
          :aria-pressed="theme === option.value"
          @click="chooseTheme(option.value, option.name)"
        >
          <span
            class="theme-preview"
            :class="`theme-preview--${option.value}`"
            aria-hidden="true"
          >
            <span class="pv-bar"><i></i><b></b></span>
            <span class="pv-grid">
              <span class="pv-card"></span>
              <span class="pv-card"></span>
            </span>
          </span>

          <span class="theme-copy">
            <strong>{{ option.name }}</strong>
            <span>{{ option.note }}</span>
          </span>

          <span class="theme-state">{{ theme === option.value ? t('Active', '当前') : '' }}</span>
        </button>
      </div>
    </section>

    <section class="card block" aria-labelledby="color-title">
      <header class="block__head">
        <div>
          <h2 id="color-title" class="section-title">{{ t('Colors', '颜色变量') }}</h2>
          <p class="section-subtitle">{{ t('Click to copy variable.', '点击色卡复制变量名') }}</p>
        </div>
        <YButton variant="outline" size="sm" @click="copyThemeVariables">
          {{ t('Copy all', '复制全部') }}
        </YButton>
      </header>

      <div class="swatch-grid">
        <button
          v-for="item in colorTokens"
          :key="item.token"
          type="button"
          class="swatch-card"
          :aria-label="`Copy ${item.token}`"
          @click="copyToken(item.token)"
        >
          <span
            class="swatch-card__color"
            :style="{ background: `var(${item.token})` }"
            aria-hidden="true"
          ></span>
          <strong class="swatch-card__name">{{ item.zh && locale === 'zh' ? item.zh : item.name }}</strong>
          <code class="swatch-card__token">{{ item.token }}</code>
          <span class="swatch-card__value">{{ resolvedValues[item.token] || '—' }}</span>
        </button>
      </div>
    </section>

    <section class="card block" aria-labelledby="radius-title">
      <h2 id="radius-title" class="section-title">{{ t('Border radius', '圆角') }}</h2>

      <div class="radius-row">
        <div v-for="item in radii" :key="item.label" class="radius-item">
          <span class="radius-box" :style="{ borderRadius: item.radius }" aria-hidden="true"></span>
          <strong>{{ item.value }}</strong>
          <span>{{ item.label }}</span>
        </div>
      </div>
    </section>

    <EditOnGithub href="https://github.com/JINYIA-UI/ui/edit/main/packages/vuepress-theme/template/docs/theme/README.md" />
  </div>
</template>

<style scoped>
.theme-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 36px;
  padding-bottom: 24px;
}

.theme-head h1 {
  color: var(--text);
  font-size: clamp(1.75rem, 2.8vw, 2.2rem);
  font-weight: 800;
  letter-spacing: -0.025em;
}

.theme-head p {
  margin-top: 8px;
  color: var(--text-2);
  font-size: 14.5px;
}

.block {
  padding: 22px 24px;
}

.block__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.theme-options {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 14px;
}

.theme-option {
  display: grid;
  grid-template-columns: 128px minmax(0, 1fr) auto;
  gap: 14px;
  align-items: center;
  padding: 10px;
  color: var(--text);
  background: var(--surface-2);
  border: 1.5px solid transparent;
  border-radius: 18px;
  cursor: pointer;
  text-align: left;
}

.theme-option:hover {
  border-color: var(--border-strong);
}

.theme-option.is-active {
  background: var(--accent-soft);
  border-color: var(--accent);
}

.theme-preview {
  --pv-bg: #ffffff;
  --pv-card: #f5f7ff;
  --pv-border: #e4e9f5;
  --pv-accent: #0052d9;
  --pv-ink: #0f172a;

  display: flex;
  flex-direction: column;
  gap: 7px;
  height: 78px;
  padding: 8px;
  background: var(--pv-bg);
  border: 1px solid var(--pv-border);
  border-radius: 12px;
}

.theme-preview--night {
  --pv-bg: #0f141e;
  --pv-card: #161e2e;
  --pv-border: #263247;
  --pv-accent: #4582e6;
  --pv-ink: #f1f5f9;
}

.pv-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 5px;
  border-bottom: 1px solid var(--pv-border);
}

.pv-bar i {
  width: 34px;
  height: 5px;
  background: var(--pv-ink);
  border-radius: 3px;
  opacity: 0.65;
}

.pv-bar b {
  width: 14px;
  height: 7px;
  background: var(--pv-accent);
  border-radius: 3px;
}

.pv-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  flex: 1 1 auto;
}

.pv-card {
  background: var(--pv-card);
  border: 1px solid var(--pv-border);
  border-radius: 6px;
}

.theme-copy {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.theme-copy strong {
  color: var(--text);
  font-size: 14px;
  font-weight: 700;
}

.theme-copy span {
  color: var(--text-3);
  font-size: 12px;
}

.theme-state {
  padding-right: 6px;
  color: var(--accent);
  font-size: 12px;
  font-weight: 700;
}

.swatch-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
  margin-top: 16px;
}

.swatch-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 8px;
  color: inherit;
  background: var(--surface-2);
  border: 1px solid transparent;
  border-radius: 14px;
  cursor: pointer;
  text-align: left;
}

.swatch-card:hover {
  border-color: var(--accent);
  background: var(--accent-soft);
}

.swatch-card__color {
  display: block;
  width: 100%;
  height: 44px;
  margin-bottom: 8px;
  border: 1px solid var(--border);
  border-radius: 10px;
}

.swatch-card__name {
  color: var(--text);
  font-size: 12.5px;
  font-weight: 650;
}

.swatch-card__token {
  margin-top: 2px;
  color: var(--accent-ink);
  font-family: var(--font-mono);
  font-size: 10.5px;
}

.swatch-card__value {
  margin-top: 2px;
  color: var(--text-3);
  font-family: var(--font-mono);
  font-size: 10px;
}

.radius-row {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
  margin-top: 14px;
}

.radius-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 16px 10px;
  background: var(--surface-2);
  border-radius: 14px;
}

.radius-box {
  width: 56px;
  height: 36px;
  background: var(--surface);
  border: 1.5px solid var(--accent);
}

.radius-item strong {
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
}

.radius-item span {
  color: var(--text-3);
  font-size: 11.5px;
}

@media (max-width: 1020px) {
  .swatch-grid,
  .radius-row {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 780px) {
  .theme-options {
    grid-template-columns: minmax(0, 1fr);
  }

  .block {
    padding: 18px 16px;
  }
}

@media (max-width: 560px) {
  .swatch-grid,
  .radius-row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .theme-option {
    grid-template-columns: 96px minmax(0, 1fr) auto;
  }
}
</style>

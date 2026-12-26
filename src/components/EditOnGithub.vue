<script setup>
import { useLocale } from '@/composables/useLocale'

defineProps({
  href: { type: String, required: true },
})

const { t } = useLocale()
</script>

<template>
  <div class="edit-gh">
    <a
      :href="href"
      target="_blank"
      rel="noopener noreferrer"
      class="edit-gh__link"
    >
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
      <span>{{ t('Edit this page on GitHub', '前往 GitHub 编辑此页') }}</span>
    </a>
  </div>
</template>

<style scoped>
.edit-gh {
  display: flex;
  align-items: center;
  padding-top: 18px;
  margin-top: 8px;
  border-top: 1px solid var(--border);
}

.edit-gh__link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--text-3);
  font-size: 13px;
  font-weight: 550;
  text-decoration: none;
  transition: color 140ms var(--ease-out);
}

.edit-gh__link:hover {
  color: var(--accent);
}

.edit-gh__link svg {
  display: block;
  flex: none;
}
</style>

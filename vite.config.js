import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: [
      { find: '@/components/ui', replacement: fileURLToPath(new URL('./packages/ui/src/components/ui', import.meta.url)) },
      { find: '@/composables/useAppearance', replacement: fileURLToPath(new URL('./packages/ui/src/composables/useAppearance.js', import.meta.url)) },
      { find: '@/composables/useToast', replacement: fileURLToPath(new URL('./packages/ui/src/composables/useToast.js', import.meta.url)) },
      { find: '@/styles/tokens.css', replacement: fileURLToPath(new URL('./packages/ui/src/styles/tokens.css', import.meta.url)) },
      { find: '@/styles/motion.css', replacement: fileURLToPath(new URL('./packages/ui/src/styles/motion.css', import.meta.url)) },
      { find: '@jinyia-ui/ui', replacement: fileURLToPath(new URL('./packages/ui/src/lib.js', import.meta.url)) },
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
    ],
  },
  build: {
    outDir: 'dist-site',
    emptyOutDir: true,
  },
})

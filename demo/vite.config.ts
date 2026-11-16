import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      // use the library straight from source
      '@teletext/ui': fileURLToPath(new URL('../ui/src/index.ts', import.meta.url)),
    },
  },
})

import { existsSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { seo } from './scripts/vite-plugin-seo.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
  define: {
    // O link do currículo só aparece quando public/cv.pdf existe (nada de link quebrado)
    __HAS_CV__: JSON.stringify(
      existsSync(fileURLToPath(new URL('./public/cv.pdf', import.meta.url))),
    ),
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2022',
    cssMinify: true,
    sourcemap: false,
  },
})

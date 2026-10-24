import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  css: {
    postcss: {}, // Explicit empty postcss config prevents Vite from searching parent directories (E:/Projects/postcss.config.mjs)
  },
})

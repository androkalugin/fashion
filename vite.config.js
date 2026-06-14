import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'url'
import { resolve } from 'path'
import { copyFileSync } from 'fs'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

const copy404Plugin = {
  name: 'copy-404',
  closeBundle() {
    copyFileSync(resolve(__dirname, 'dist/index.html'), resolve(__dirname, 'dist/404.html'))
  },
}

export default defineConfig({
  plugins: [react(), copy404Plugin],
  base: '/fashion/',
})

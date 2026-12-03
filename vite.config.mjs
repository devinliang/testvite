import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

// 在 ES Module 環境中手動定義 __dirname
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
  root: path.resolve(__dirname, 'src'),
  base: '/testvite/',
  build: {
    outDir: '../dist',
    emptyOutDir: true
  },
  server: {
    port: 8080
  }
  
})
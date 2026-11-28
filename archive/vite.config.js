import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/* Frozen copy of the 2025 postal-themed portfolio, served at /archive.
   Built after the main site into dist/archive (see "build" in package.json). */
export default defineConfig({
  root: __dirname,
  base: '/archive/',
  cacheDir: path.resolve(__dirname, '../node_modules/.vite-archive'),
  publicDir: path.resolve(__dirname, '../public'),
  plugins: [react()],
  css: { postcss: path.resolve(__dirname) },
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  server: { port: 5174 },
  build: { outDir: path.resolve(__dirname, '../dist/archive'), emptyOutDir: true },
})

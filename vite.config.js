import { defineConfig, createServer } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/* The archive (/archive) is its own Vite app with its own Tailwind config.
   In production it is built into dist/archive; in dev this mounts its Vite
   server inside the main one, so /archive works on the same port. */
function archiveDev() {
  let archive
  return {
    name: 'archive-dev',
    apply: 'serve',
    async configureServer(server) {
      archive = await createServer({
        configFile: path.resolve(__dirname, 'archive/vite.config.js'),
        server: { middlewareMode: true, hmr: { port: 24690 } },
        appType: 'spa',
      })
      server.middlewares.use((req, res, next) => {
        if (req.url === '/archive' || req.url.startsWith('/archive/') || req.url.startsWith('/archive?')) {
          if (req.url === '/archive') req.url = '/archive/'
          return archive.middlewares(req, res, next)
        }
        next()
      })
      server.httpServer?.once('close', () => archive?.close())
    },
    // `vite preview`: send archive page routes to the archive's own index.html
    // (Vercel does the same through the rewrites in vercel.json)
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const p = req.url.split('?')[0]
        if ((p === '/archive' || p.startsWith('/archive/')) && !path.extname(p)) req.url = '/archive/index.html'
        next()
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [archiveDev(), react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: 'dist',
  },
})

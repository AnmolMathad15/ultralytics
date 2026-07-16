import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import fs from 'fs'

// onnxruntime-web MJS glue files — must be served at the root URL but cannot
// live in public/ (Vite blocks dynamic-import of public/ files in dev mode).
// This plugin:
//   DEV:  intercepts requests BEFORE Vite's own middleware and streams the
//         file directly from node_modules (bypasses the /public restriction)
//   PROD: copies the same files to outDir after the bundle is written
const ORT_MJS = [
  'ort-wasm-simd-threaded.jsep.mjs',
  'ort-wasm-simd-threaded.mjs',
]
const ortDist = path.resolve(__dirname, 'node_modules/onnxruntime-web/dist')

const serveOrtPlugin = {
  name: 'serve-ort-mjs',
  // Add middleware DIRECTLY (no `return`) so it runs BEFORE Vite's own
  // static-file middleware and before the /public check fires.
  configureServer(server: any) {
    server.middlewares.use((req: any, res: any, next: () => void) => {
      const url: string = ((req.url as string) ?? '').split('?')[0].replace(/^\//, '')
      if (ORT_MJS.includes(url)) {
        const file = path.join(ortDist, url)
        if (fs.existsSync(file)) {
          res.setHeader('Content-Type', 'text/javascript; charset=utf-8')
          res.setHeader('Cache-Control', 'max-age=3600')
          fs.createReadStream(file).pipe(res)
          return
        }
      }
      next()
    })
  },
  // Copy MJS glue files to dist/ root after the production bundle is written.
  closeBundle() {
    const outDir = path.resolve(__dirname, 'dist')
    if (!fs.existsSync(outDir)) return
    for (const file of ORT_MJS) {
      const src = path.join(ortDist, file)
      const dest = path.join(outDir, file)
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest)
        console.log(`[serve-ort-mjs] Copied ${file} → dist/`)
      }
    }
  },
}

export default defineConfig({
  plugins: [react(), serveOrtPlugin],
  optimizeDeps: {
    exclude: ['onnxruntime-web'],
  },
  server: {
    host: '0.0.0.0',
    port: 5000,
    allowedHosts: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/api/, ''),
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@assets': path.resolve(__dirname, './src/assets'),
    },
  },
})

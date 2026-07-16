#!/usr/bin/env node
// Copies onnxruntime-web WASM + MJS files to public/ so they are served
// at the root URL in both dev (Vite) and production (Vercel static build).
// Run automatically via the "postinstall" npm script.

const fs = require('fs')
const path = require('path')

const src  = path.join(__dirname, '../node_modules/onnxruntime-web/dist')
const dest = path.join(__dirname, '../public')

// Only WASM binaries go into public/ — they're served via fetch(), not import().
// The MJS glue files are served in dev via vite.config.ts's serveOrtPlugin
// and copied to dist/ at build time by the same plugin's closeBundle hook.
const needed = [
  'ort-wasm-simd-threaded.jsep.wasm',
  'ort-wasm-simd-threaded.wasm',
]

for (const file of needed) {
  const srcFile  = path.join(src, file)
  const destFile = path.join(dest, file)
  if (!fs.existsSync(srcFile)) { console.warn(`[copy-ort-wasm] Missing: ${file}`); continue }
  fs.copyFileSync(srcFile, destFile)
  const size = (fs.statSync(destFile).size / 1024 / 1024).toFixed(1)
  console.log(`[copy-ort-wasm] Copied ${file} (${size} MB)`)
}

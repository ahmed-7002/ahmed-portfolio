import { readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

interface VercelConfig {
  headers: { source: string; headers: { key: string; value: string }[] }[]
}

// `vite preview` sends the production headers, so CSP problems show up locally.
const vercel = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8')) as VercelConfig
const siteHeaders = vercel.headers.find(({ source }) => source === '/(.*)')?.headers ?? []

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The CSP does not allow data: fonts, so never inline assets.
  // Three.js is one large chunk by nature; it loads lazily after the page is usable.
  build: { assetsInlineLimit: 0, chunkSizeWarningLimit: 1000 },
  preview: { headers: Object.fromEntries(siteHeaders.map(({ key, value }) => [key, value])) },
  test: { include: ['{src,server,shared}/**/*.test.ts'] },
})

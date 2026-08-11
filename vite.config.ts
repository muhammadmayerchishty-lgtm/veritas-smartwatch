import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import apiPlugin from './vite-plugin-api.mjs'

// Single dev process: Vite serves the React app AND mounts the
// /api handlers (Gemini proxy, /status, Sheets bridge) on the same
// dev server via vite-plugin-api.mjs. The same handlers are reused by
// server/index.mjs for production.
export default defineConfig({
  plugins: [react(), tailwindcss(), apiPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Cache the heavy 3D and animation libraries independently so the
          // main bundle stays lean and vendor chunks are only re-fetched on change.
          if (id.includes('node_modules/three') || id.includes('node_modules/@react-three')) return 'three'
          if (id.includes('node_modules/framer-motion')) return 'motion'
        }
      }
    }
  },
  server: {
    port: 5173
  }
})
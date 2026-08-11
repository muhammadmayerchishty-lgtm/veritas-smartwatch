// Production server: serves the built app (dist/) and mounts the same
// /api handlers as the dev plugin. Run with:  npm start
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildApiRouter } from './apiHandler.mjs'
import { ensureEnv } from './env.mjs'

ensureEnv()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PROJECT_ROOT = path.resolve(__dirname, '..')
const DIST = path.join(PROJECT_ROOT, 'dist')

const app = express()
const PORT = Number(process.env.PORT) || 8787

app.use('/api', buildApiRouter())

// Static app
if (process.env.NODE_ENV !== 'production-strict') {
  app.use(express.static(DIST))
  // SPA fallback (HashRouter also works without this, but keep it for safety)
  app.get('*', (_req, res) => res.sendFile(path.join(DIST, 'index.html')))
}

app.listen(PORT, () => {
  console.log(`[mayer-agent] server running on http://localhost:${PORT}`)
  console.log(`[mayer-agent] AI bridge: ${process.env.GEMINI_API_KEY ? 'configured' : 'NOT configured (local engines only)'}`)
  console.log(`[mayer-agent] Sheets bridge: ${process.env.SHEETS_BRIDGE_URL ? 'configured' : 'NOT configured'}`)
})
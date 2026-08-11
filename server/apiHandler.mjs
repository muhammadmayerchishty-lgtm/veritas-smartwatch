// Shared /api handlers — reused by BOTH the Vite dev plugin and the
// production Express server. Keeps the key out of the browser:
//   /api/status  -> what's configured (never exposes secrets)
//   /api/ai      -> Gemini generateContent proxy (appends key server-side)
//   /api/sheets  -> forward sync/email payloads to the Apps Script bridge
import { Router } from 'express'
import { ensureEnv } from './env.mjs'

ensureEnv()

const API_VERSION = '1.0.0'

// ---------------------------------------------------------------------------
// Gemini proxy
// ---------------------------------------------------------------------------
async function geminiGenerate(system, prompt, model) {
  const key = process.env.GEMINI_API_KEY
  if (!key || !prompt) return { configured: false }
  const m = model || process.env.GEMINI_MODEL || 'gemini-2.5-flash'
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    m
  )}:generateContent?key=${key}`

  const contents = []
  if (system) contents.push({ role: 'user', parts: [{ text: system }] })
  contents.push({ role: 'user', parts: [{ text: prompt }] })

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 4096
      }
    })
  })

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    return {
      ok: false,
      configured: true,
      error: `Gemini HTTP ${res.status}`,
      detail: text.slice(0, 500)
    }
  }

  const data = await res.json()
  const text =
    data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || ''
  return { ok: true, configured: true, text, model: m }
}

// ---------------------------------------------------------------------------
// Apps Script bridge forwarder (Google Sheets sync + MailApp email)
// ---------------------------------------------------------------------------
async function bridgeCall(payload) {
  const url = process.env.SHEETS_BRIDGE_URL
  if (!url) return { configured: false, ok: false, error: 'bridge unconfigured' }
  const token = process.env.SHEETS_BRIDGE_TOKEN || ''
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ token, ...payload })
  })
  let body
  try {
    body = await res.json()
  } catch {
    body = await res.text().catch(() => '')
  }
  return { ok: res.ok, configured: true, status: res.status, body }
}

// ---------------------------------------------------------------------------
function jsonBody() {
  return (req, res, next) => {
    if (req.method === 'GET') return next()
    let data = ''
    req.setEncoding('utf8')
    req.on('data', (chunk) => {
      data += chunk
      if (data.length > 4_000_000) req.destroy()
    })
    req.on('end', () => {
      if (data) {
        try {
          req.body = JSON.parse(data)
        } catch {
          req.body = {}
        }
      } else {
        req.body = {}
      }
      next()
    })
    req.on('error', () => {
      req.body = {}
      next()
    })
  }
}

// ---------------------------------------------------------------------------
export function buildApiRouter() {
  const router = Router()
  router.use(jsonBody())

  router.get('/status', (_req, res) => {
    res.json({
      ok: true,
      version: API_VERSION,
      aiConfigured: !!process.env.GEMINI_API_KEY,
      aiModel: process.env.GEMINI_MODEL || null,
      sheetsConfigured: !!process.env.SHEETS_BRIDGE_URL,
      emailBridgeConfigured: !!process.env.SHEETS_BRIDGE_URL,
      mode: process.env.GEMINI_API_KEY ? 'hybrid' : 'local-engines-only',
      ts: new Date().toISOString()
    })
  })

  router.post('/ai', async (req, res) => {
    const { system, prompt, model } = req.body || {}
    try {
      const result = await geminiGenerate(system, prompt, model)
      res.json(result)
    } catch (err) {
      res
        .status(500)
        .json({ ok: false, configured: true, error: String(err?.message || err) })
    }
  })

  router.post('/sheets/sync', async (req, res) => {
    const { leads, jobs } = req.body || {}
    try {
      const result = await bridgeCall({ action: 'sync', leads, jobs })
      res.json(result)
    } catch (err) {
      res
        .status(500)
        .json({ ok: false, configured: true, error: String(err?.message || err) })
    }
  })

  router.post('/email', async (req, res) => {
    const { to, subject, body } = req.body || {}
    try {
      const result = await bridgeCall({ action: 'email', to, subject, body })
      res.json(result)
    } catch (err) {
      res
        .status(500)
        .json({ ok: false, configured: true, error: String(err?.message || err) })
    }
  })

  router.get('/ping', (_req, res) => res.json({ ok: true, ts: Date.now() }))

  return router
}
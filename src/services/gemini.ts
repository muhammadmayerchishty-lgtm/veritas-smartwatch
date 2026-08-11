// Thin client for the local AI bridge (/api/ai). The bridge is mounted by
// vite-plugin-api.mjs (dev) or server/index.mjs (prod) and appends the
// GEMINI_API_KEY from .env server-side — the browser never sees the key.
import type { ApiStatus } from '../types'

async function apiFetch(path: string, body?: unknown): Promise<{ ok: boolean; status: number; data: any }> {
  try {
    const res = await fetch(`/api${path}`, {
      method: body !== undefined ? 'POST' : 'GET',
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined
    })
    let data: any
    try {
      data = await res.json()
    } catch {
      data = null
    }
    return { ok: res.ok, status: res.status, data }
  } catch {
    return { ok: false, status: 0, data: null }
  }
}

export async function getApiStatus(): Promise<ApiStatus> {
  const r = await apiFetch('/status')
  if (!r.data) {
    return {
      ok: false,
      aiConfigured: false,
      aiModel: null,
      sheetsConfigured: false,
      emailBridgeConfigured: false,
      mode: 'ai-bridge-offline',
      checking: false,
      lastChecked: new Date().toISOString()
    }
  }
  const d = r.data
  return {
    ok: !!d.ok,
    aiConfigured: !!d.aiConfigured,
    aiModel: d.aiModel ?? null,
    sheetsConfigured: !!d.sheetsConfigured,
    emailBridgeConfigured: !!d.emailBridgeConfigured,
    mode: d.mode ?? 'unknown',
    checking: false,
    lastChecked: new Date().toISOString()
  }
}

export async function aiGenerate(opts: {
  system?: string
  prompt: string
  model?: string
}): Promise<{ ok: boolean; configured: boolean; text?: string; error?: string }> {
  const r = await apiFetch('/ai', { system: opts.system, prompt: opts.prompt, model: opts.model })
  if (r.status === 0) return { ok: false, configured: false, error: 'AI Bridge offline — using local engine.' }
  if (!r.data) return { ok: false, configured: false, error: 'AI Bridge offline — using local engine.' }
  if (!r.data.configured) return { ok: false, configured: false, error: 'AI not configured (no key in .env) — using local engine.' }
  if (!r.data.ok) return { ok: false, configured: true, error: `${r.data.error ?? 'Gemini error'}` }
  return { ok: true, configured: true, text: r.data.text }
}
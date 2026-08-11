// Tiny helpers shared across the app.

export function uid(prefix = ''): string {
  const raw =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`
  return prefix ? `${prefix}_${raw}` : raw
}

export function nowIso(): string {
  return new Date().toISOString()
}

/** Truncate long text with an ellipsis. */
export function clampText(s: string, max: number): string {
  const str = String(s ?? '')
  return str.length > max ? str.slice(0, max - 1).trimEnd() + '…' : str
}

/** Safe number between 0 and 100. */
export function clampScore(n: number): number {
  if (!Number.isFinite(n)) return 0
  return Math.max(0, Math.min(100, Math.round(n)))
}

export function formatDate(iso: string): string {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

export function relativeFromNow(iso: string): string {
  if (!iso) return '—'
  const t = new Date(iso).getTime()
  if (Number.isNaN(t)) return iso
  const diff = Date.now() - t
  const days = Math.floor(diff / 86_400_000)
  if (days > 30) return formatDate(iso)
  if (days >= 1) return `${days}d ago`
  const hours = Math.max(0, Math.floor(diff / 3_600_000))
  if (hours >= 1) return `${hours}h ago`
  const mins = Math.max(0, Math.floor(diff / 60_000))
  return `${mins}m ago`
}
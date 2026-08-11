import type { WatchFace } from '../../../store/useConfigStore'

export const FACE_SIZE = 512

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Live Pakistan Standard Time (Asia/Karachi, UTC+5) split into renderable parts.
 * The brand is Lahore-based, so the watch always reads PKT regardless of the
 * visitor's machine timezone.
 */
function pktParts(now: Date) {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Karachi',
    weekday: 'short',
    month: 'short',
    day: '2-digit',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: false,
  })
  const p = fmt.formatToParts(now)
  const v = (t: string) => p.find((x) => x.type === t)?.value ?? ''
  const longFmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Karachi', weekday: 'long' })
  const yearFmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Karachi', year: 'numeric' })
  return {
    h: Number(v('hour')) || 0,
    m: Number(v('minute')) || 0,
    s: Number(v('second')) || 0,
    weekday: v('weekday'),
    weekdayLong: longFmt.format(now),
    month: v('month'),
    day: v('day'),
    year: yearFmt.format(now),
  }
}

function seededRandom(seed: number) {
  let s = seed >>> 0
  return () => {
    s += 0x6d2b79f5
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function drawWordmark(ctx: CanvasRenderingContext2D, size: number, accent: string) {
  ctx.fillStyle = 'rgba(242,239,232,0.55)'
  ctx.font = `500 13px Manrope, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('VERITAS', size / 2, size * 0.13)
  ctx.fillStyle = accent
  ctx.font = `500 8px Manrope, sans-serif`
  ctx.fillText('PRECISION  ·  INTEGRITY  ·  TIME', size / 2, size * 0.17)
}

function drawDateChip(
  ctx: CanvasRenderingContext2D,
  size: number,
  d: { weekday: string; day: string; month: string }
) {
  const label = `${d.weekday.toUpperCase()}  ·  ${d.day} ${d.month.toUpperCase()}`
  const w = 150
  const x = size / 2 - w / 2
  ctx.fillStyle = 'rgba(255,255,255,0.05)'
  roundRect(ctx, x, size * 0.21, w, 30, 15)
  ctx.fill()
  ctx.strokeStyle = 'rgba(242,239,232,0.14)'
  ctx.lineWidth = 1
  roundRect(ctx, x, size * 0.21, w, 30, 15)
  ctx.stroke()
  ctx.fillStyle = 'rgba(242,239,232,0.8)'
  ctx.font = `500 11px Manrope, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(label, size / 2, size * 0.21 + 15)
}

function drawMinuteTrack(ctx: CanvasRenderingContext2D, size: number, accent: string) {
  const c = size / 2
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2
    const major = i % 5 === 0
    const r0 = major ? size * 0.34 : size * 0.365
    const r1 = size * 0.39
    ctx.strokeStyle = major ? 'rgba(242,239,232,0.75)' : 'rgba(242,239,232,0.22)'
    ctx.lineWidth = major ? 2 : 1
    ctx.beginPath()
    ctx.moveTo(c + Math.cos(a) * r0, c + Math.sin(a) * r0)
    ctx.lineTo(c + Math.cos(a) * r1, c + Math.sin(a) * r1)
    ctx.stroke()
  }
  // inner accent ring
  ctx.strokeStyle = accent + '55'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.arc(c, c, size * 0.3, 0, Math.PI * 2)
  ctx.stroke()
}

export function drawFace(
  ctx: CanvasRenderingContext2D,
  size: number,
  face: WatchFace,
  accent: string,
  now: Date
) {
  const c = size / 2

  // Screen base — deep, slightly warm black with a soft vignette.
  const g = ctx.createRadialGradient(c, c, size * 0.04, c, c, size * 0.72)
  g.addColorStop(0, '#121318')
  g.addColorStop(1, '#050506')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  ctx.fillStyle = 'rgba(0,0,0,0.28)'
  ctx.fillRect(0, 0, size, size)

  const { h: hh, m: mm, s: ss, weekday, weekdayLong, month, day, year } = pktParts(now)
  const time = `${pad(hh % 12 || 12)}:${pad(mm)}`

  if (face === 'precision') {
    drawWordmark(ctx, size, accent)
    drawDateChip(ctx, size, { weekday, day, month })
    drawMinuteTrack(ctx, size, accent)
    // time
    ctx.fillStyle = 'rgba(242,239,232,0.95)'
    ctx.font = `600 ${size * 0.2}px Manrope, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(time, c, size * 0.55)
    // seconds readout + live seconds hand
    const sAngle = (ss / 60) * Math.PI * 2 - Math.PI / 2
    ctx.strokeStyle = accent
    ctx.lineWidth = 2.5
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(c, size * 0.55)
    ctx.lineTo(c + Math.cos(sAngle) * size * 0.18, size * 0.55 + Math.sin(sAngle) * size * 0.18)
    ctx.stroke()
    ctx.fillStyle = 'rgba(242,239,232,0.5)'
    ctx.font = `500 ${size * 0.032}px JetBrains Mono, monospace`
    ctx.fillText(`${pad(ss)}", ${hh >= 12 ? 'PM' : 'AM'}`, c, size * 0.83)
  }

  if (face === 'minimal') {
    drawWordmark(ctx, size, accent)
    ctx.fillStyle = 'rgba(242,239,232,0.95)'
    ctx.font = `300 ${size * 0.24}px Manrope, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(time, c, size * 0.44)
    // date
    ctx.fillStyle = 'rgba(242,239,232,0.55)'
    ctx.font = `500 ${size * 0.04}px Manrope, sans-serif`
    ctx.fillText(`${weekdayLong.toUpperCase()}  ·  ${day} ${month.toUpperCase()}`, c, size * 0.6)
    // brass rule + PM dot
    ctx.strokeStyle = accent
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(c - 40, size * 0.66)
    ctx.lineTo(c + 40, size * 0.66)
    ctx.stroke()
    ctx.fillStyle = accent
    ctx.beginPath()
    ctx.arc(c + 40, size * 0.6, 5, 0, Math.PI * 2)
    ctx.fill()
  }

  if (face === 'chronograph') {
    drawWordmark(ctx, size, accent)
    // three sub-dials
    const dials = [
      { x: size * 0.27, y: size * 0.62, label: 'ACTIVITY', value: '76%' },
      { x: size * 0.73, y: size * 0.62, label: 'PULSE', value: '64' },
      { x: size * 0.5, y: size * 0.85, label: 'ALT', value: '312m' },
    ]
    for (const d of dials) {
      ctx.strokeStyle = 'rgba(242,239,232,0.14)'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.arc(d.x, d.y, size * 0.075, 0, Math.PI * 2)
      ctx.stroke()
      ctx.strokeStyle = accent
      ctx.lineWidth = 3
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.arc(d.x, d.y, size * 0.075, -Math.PI / 2, -Math.PI / 2 + Math.PI * 1.5)
      ctx.stroke()
      ctx.fillStyle = 'rgba(242,239,232,0.9)'
      ctx.font = `600 ${size * 0.045}px Manrope, sans-serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(d.value, d.x, d.y + size * 0.005)
      ctx.fillStyle = 'rgba(242,239,232,0.4)'
      ctx.font = `500 ${size * 0.022}px Manrope, sans-serif`
      ctx.fillText(d.label, d.x, d.y + size * 0.1)
    }
    // center time
    ctx.fillStyle = 'rgba(242,239,232,0.95)'
    ctx.font = `600 ${size * 0.075}px Manrope, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(time, c, size * 0.32)
    ctx.fillStyle = 'rgba(242,239,232,0.45)'
    ctx.font = `500 ${size * 0.03}px JetBrains Mono, monospace`
    ctx.fillText(`${pad(ss)}"`, c, size * 0.39)
  }

  if (face === 'cosmos') {
    const rng = seededRandom(2026)
    // starfield
    for (let i = 0; i < 160; i++) {
      const x = rng() * size
      const y = rng() * size
      const r = rng() * 1.6 + 0.3
      ctx.fillStyle = `rgba(242,239,232,${rng() * 0.7})`
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
    }
    // moon
    const mx = size * 0.78
    const my = size * 0.3
    const mr = size * 0.075
    ctx.fillStyle = '#e8e2d4'
    ctx.beginPath()
    ctx.arc(mx, my, mr, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#0c0d10'
    ctx.beginPath()
    ctx.arc(mx - mr * 0.35, my - mr * 0.15, mr * 0.92, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = 'rgba(242,239,232,0.4)'
    ctx.font = `500 ${size * 0.026}px Manrope, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('MOON PHASE', mx, my + mr + size * 0.03)
    // time
    ctx.fillStyle = 'rgba(242,239,232,0.95)'
    ctx.font = `300 ${size * 0.13}px Manrope, sans-serif`
    ctx.fillText(time, c, size * 0.55)
    ctx.fillStyle = 'rgba(242,239,232,0.45)'
    ctx.font = `500 ${size * 0.032}px JetBrains Mono, monospace`
    ctx.fillText(`${day} ${month} · ${year}`, c, size * 0.66)
  }
}

import type { AccentColor, CaseFinish, StrapType, WatchFace } from '../store/useConfigStore'

export const NAV_LINKS = [
  { label: 'Collection', href: '#collection' },
  { label: 'Features', href: '#features' },
  { label: 'Technology', href: '#technology' },
  { label: 'Craftsmanship', href: '#craftsmanship' },
  { label: 'Performance', href: '#performance' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const

export interface FinishOption {
  id: CaseFinish
  name: string
  description: string
  price: number
}

export const CASE_FINISHES: FinishOption[] = [
  { id: 'obsidian', name: 'Obsidian', description: 'Sandblasted matte black — understated, surgical.', price: 0 },
  { id: 'titanium', name: 'Titanium', description: 'Grade-5 brushed titanium, natural and warm.', price: 120 },
  { id: 'silver', name: 'Silver', description: 'High-polish sterling silver for a mirror finish.', price: 120 },
  { id: 'graphite', name: 'Graphite', description: 'Dark micro-blasted graphite, low-gloss depth.', price: 80 },
]

export interface StrapOption {
  id: StrapType
  name: string
  description: string
  price: number
}

export const STRAPS: StrapOption[] = [
  { id: 'obsidian-sport', name: 'Obsidian Sport', description: 'Matte fluoroelastomer, featherweight and resilient.', price: 0 },
  { id: 'titanium-link', name: 'Titanium Link', description: 'Fully articulating titanium links, brushed to match.', price: 200 },
  { id: 'classic-leather', name: 'Classic Leather', description: 'Vegetable-tanned leather, softly aged by wear.', price: 90 },
  { id: 'performance-band', name: 'Performance Band', description: 'Woven technical textile with a magnetic clasp.', price: 70 },
]

export interface FaceOption {
  id: WatchFace
  name: string
  description: string
}

export const WATCH_FACES: FaceOption[] = [
  { id: 'precision', name: 'Precision', description: 'Minute-marked dial with a live sweeping seconds hand.' },
  { id: 'minimal', name: 'Minimal', description: 'Time and date only. Nothing else to read.' },
  { id: 'chronograph', name: 'Chronograph', description: 'Sub-dials for activity, heart and altitude.' },
  { id: 'cosmos', name: 'Cosmos', description: 'A quiet night-sky face with the phase of the moon.' },
]

export interface AccentOption {
  id: AccentColor
  name: string
  hex: string
}

export const ACCENTS: AccentOption[] = [
  { id: 'brass', name: 'Brass', hex: '#c8b8a0' },
  { id: 'platinum', name: 'Platinum', hex: '#c7ccd4' },
  { id: 'rose', name: 'Rose', hex: '#d8b2a6' },
  { id: 'slate', name: 'Slate', hex: '#8fa1b8' },
]

/** Base price of the configurable watch in the customizer. */
export const CUSTOMIZER_BASE_PRICE = 1299

export function finishById(id: CaseFinish): FinishOption {
  return CASE_FINISHES.find((o) => o.id === id) ?? CASE_FINISHES[0]
}
export function strapById(id: StrapType): StrapOption {
  return STRAPS.find((o) => o.id === id) ?? STRAPS[0]
}
export function accentById(id: AccentColor): AccentOption {
  return ACCENTS.find((o) => o.id === id) ?? ACCENTS[0]
}

export const CONTACT = {
  location: 'Lahore, Pakistan',
  email: 'muhammadmayerchishty@gmail.com',
  phone: '03704921264',
  linkedin: 'https://www.linkedin.com/in/muhammad-mayer-chishty-8b269341a/',
  instagram: 'https://www.instagram.com/mayeredits1/',
} as const

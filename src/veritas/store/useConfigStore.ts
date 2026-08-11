import { create } from 'zustand'

export type CaseFinish = 'obsidian' | 'titanium' | 'silver' | 'graphite'
export type StrapType = 'obsidian-sport' | 'titanium-link' | 'classic-leather' | 'performance-band'
export type WatchFace = 'precision' | 'minimal' | 'chronograph' | 'cosmos'
export type AccentColor = 'brass' | 'platinum' | 'rose' | 'slate'

interface ConfigState {
  caseFinish: CaseFinish
  strap: StrapType
  face: WatchFace
  accent: AccentColor
  setCaseFinish: (v: CaseFinish) => void
  setStrap: (v: StrapType) => void
  setFace: (v: WatchFace) => void
  setAccent: (v: AccentColor) => void
}

/** Drives the 3D watch, the customizer UI, and the purchase summary. */
export const useConfigStore = create<ConfigState>((set) => ({
  caseFinish: 'obsidian',
  strap: 'obsidian-sport',
  face: 'precision',
  accent: 'brass',
  setCaseFinish: (caseFinish) => set({ caseFinish }),
  setStrap: (strap) => set({ strap }),
  setFace: (face) => set({ face }),
  setAccent: (accent) => set({ accent }),
}))

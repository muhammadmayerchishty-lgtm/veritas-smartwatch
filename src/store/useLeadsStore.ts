import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Lead } from '../types'

interface LeadsState {
  leads: Lead[]
  addLead: (lead: Lead) => void
  addLeads: (ls: Lead[]) => void
  updateLead: (id: string, patch: Partial<Lead>) => void
  removeLead: (id: string) => void
  seed: (ls: Lead[], replace?: boolean) => void
  wipe: () => void
}

export const useLeadsStore = create<LeadsState>()(
  persist(
    (set) => ({
      leads: [],
      addLead: (lead) => set((s) => ({ leads: [lead, ...s.leads] })),
      addLeads: (ls) => set((s) => ({ leads: [...ls, ...s.leads] })),
      updateLead: (id, patch) =>
        set((s) => ({
          leads: s.leads.map((l) => (l.id === id ? { ...l, ...patch, dateModified: new Date().toISOString() } : l))
        })),
      removeLead: (id) => set((s) => ({ leads: s.leads.filter((l) => l.id !== id) })),
      seed: (ls, replace = false) =>
        set((s) => {
          if (replace) return { leads: ls }
          const existing = new Set(s.leads.map((l) => l.id))
          const fresh = ls.filter((l) => !existing.has(l.id))
          return { leads: [...fresh, ...s.leads] }
        }),
      wipe: () => set({ leads: [] })
    }),
    { name: 'mba-leads-v1', version: 1 }
  )
)
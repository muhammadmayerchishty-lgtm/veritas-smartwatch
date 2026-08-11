import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Company, Lead } from '../types'

interface CompaniesState {
  companies: Company[]
  addCompany: (c: Company) => void
  updateCompany: (id: string, patch: Partial<Company>) => void
  removeCompany: (id: string) => void
  wipe: () => void
}

export const useCompaniesStore = create<CompaniesState>()(
  persist(
    (set) => ({
      companies: [],
      addCompany: (c) => set((s) => ({ companies: [c, ...s.companies] })),
      updateCompany: (id, patch) =>
        set((s) => ({ companies: s.companies.map((c) => (c.id === id ? { ...c, ...patch } : c)) })),
      removeCompany: (id) => set((s) => ({ companies: s.companies.filter((c) => c.id !== id) })),
      wipe: () => set({ companies: [] })
    }),
    { name: 'mba-companies-v1', version: 1 }
  )
)

/** Derive an up-to-date company list by aggregating current leads, merging any
 *  manually-stored notes (LinkedIn URL, public page flag, custom notes). */
export function aggregateCompanies(leads: Lead[], stored: Company[]): Company[] {
  const storedByKey = new Map(stored.map((c) => [c.name.toLowerCase().trim(), c]))
  const out: Company[] = []
  const seen = new Set<string>()

  for (const lead of leads) {
    const key = lead.business.toLowerCase().trim()
    if (seen.has(key)) continue
    seen.add(key)
    const existing = storedByKey.get(key)
    const domain = lead.website && lead.website !== 'Not found' ? lead.website.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/.*$/, '') : ''
    out.push({
      id: existing?.id ?? `company_${key}`,
      name: lead.business,
      domain,
      industry: lead.industry,
      city: lead.city,
      state: lead.state,
      linkedinUrl: existing?.linkedinUrl ?? 'Not found',
      publicPage: existing?.publicPage ?? false,
      notes: existing?.notes ?? '',
      foundVia: existing?.foundVia ?? lead.source,
      leadIds: [lead.id],
      dateFound: existing?.dateFound ?? new Date().toISOString()
    })
  }

  // Manual-only companies (e.g. from LinkedIn research) not tied to a lead.
  for (const c of stored) {
    const key = c.name.toLowerCase().trim()
    if (!seen.has(key)) {
      seen.add(key)
      out.push(c)
    }
  }
  return out
}
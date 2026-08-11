import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Job } from '../types'

interface JobsState {
  jobs: Job[]
  addJob: (job: Job) => void
  addJobs: (js: Job[]) => void
  updateJob: (id: string, patch: Partial<Job>) => void
  removeJob: (id: string) => void
  seed: (js: Job[], replace?: boolean) => void
  wipe: () => void
}

export const useJobsStore = create<JobsState>()(
  persist(
    (set) => ({
      jobs: [],
      addJob: (job) => set((s) => ({ jobs: [job, ...s.jobs] })),
      addJobs: (js) => set((s) => ({ jobs: [...js, ...s.jobs] })),
      updateJob: (id, patch) => set((s) => ({ jobs: s.jobs.map((j) => (j.id === id ? { ...j, ...patch } : j)) })),
      removeJob: (id) => set((s) => ({ jobs: s.jobs.filter((j) => j.id !== id) })),
      seed: (js, replace = false) =>
        set((s) => {
          if (replace) return { jobs: js }
          const existing = new Set(s.jobs.map((j) => j.id))
          const fresh = js.filter((j) => !existing.has(j.id))
          return { jobs: [...fresh, ...s.jobs] }
        }),
      wipe: () => set({ jobs: [] })
    }),
    { name: 'mba-jobs-v1', version: 1 }
  )
)
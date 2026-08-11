// ===========================================================================
// JOB MATCHING ENGINE — compares a job against Mayer's REAL profile only.
// Dimensions: Skill 30 · Experience 15 · Service 20 · Tech 15 · Industry 20.
// NEVER claims a skill/experience that is not in src/data/profile.ts.
// ===========================================================================
import { PROFILE } from '../../data/profile'
import type { Job, JobMatch } from '../../types'
import { clampScore } from '../../utils/id'

// Full profile keyword universe (skills + services + tech), lowercased.
const PROFILE_UNIVERSE: Set<string> = (() => {
  const s = new Set<string>()
  for (const k of [...PROFILE.skills, ...PROFILE.services, ...PROFILE.techStack, ...PROFILE.defaultJobKeywords]) {
    s.add(k.toLowerCase().trim())
  }
  return s
})()

const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9+.#]/g, ' ').replace(/\s+/g, ' ').trim()

function tokenize(s: string): string[] {
  return normalize(s).split(' ').filter(Boolean)
}

/** Does any profile keyword appear in the text? Returns matched profile keywords. */
export function matchProfileKeywords(text: string): string[] {
  const t = ` ${normalize(text)} `
  const hits: string[] = []
  for (const kw of PROFILE_UNIVERSE) {
    if (t.includes(` ${kw} `)) hits.push(kw)
  }
  return hits
}

/** Split required skills list into matched vs missing vs tech-categorized. */
export function splitSkills(required: string[]): {
  matched: string[]
  missing: string[]
  matchedTech: string[]
} {
  const matched: string[] = []
  const missing: string[] = []
  const matchedTech: string[] = []
  const techSet = new Set(PROFILE.techStack.map((t) => t.toLowerCase()))
  for (const skill of required) {
    const sk = normalize(skill)
    if (PROFILE_UNIVERSE.has(sk)) {
      matched.push(skill)
      if (techSet.has(sk)) matchedTech.push(skill)
    } else {
      missing.push(skill)
    }
  }
  return { matched, missing, matchedTech }
}

export interface JobMatchInput {
  title: string
  company: string
  location: string
  remote: string
  requiredSkills: string[]
  description: string
}

/** Build the per-dimension + overall job match. */
export function matchJob(input: JobMatchInput): {
  match: JobMatch
  whyMatch: string[]
  missingSkills: string[]
  requiredSkills: string[]
  matched: string[]
} {
  const text = `${input.title} ${input.company} ${input.location} ${input.remote} ${input.requiredSkills.join(' ')} ${input.description}`

  // Determine the required skill set: explicit list, else keyword hits in text.
  const explicitSkills = input.requiredSkills.length > 0 ? input.requiredSkills : matchProfileKeywords(text)
  const { matched, missing, matchedTech } = splitSkills(explicitSkills)
  const requiredCount = Math.max(1, explicitSkills.length)

  // Skill /30
  const skill = clampScore((matched.length / requiredCount) * 30)

  // Experience /15 — years requested (parsed) vs 5 years.
  const yearsReq = parseYears(`${input.title} ${input.description}`)
  const experience = clampScore(
    yearsReq === null ? 11 : yearsReq <= PROFILE.yearsExperience ? 15 : Math.max(6, 15 - (yearsReq - PROFILE.yearsExperience) * 2)
  )

  // Service /20 — did keywords hit design/brand/automation/web service families?
  const hits = matchProfileKeywords(text)
  const serviceFamilies = ['design', 'brand', 'logo', 'social media', 'web', 'ui', 'ux', 'automation', 'ai', 'react']
  const familyHits = hits.filter((h) => serviceFamilies.some((f) => h.includes(f)))
  const service = clampScore(hits.length === 0 ? 6 : Math.min(20, 6 + familyHits.length * 3 + Math.min(6, (hits.length - familyHits.length) * 2)))

  // Tech /15
  const tech = clampScore(matchedTech.length === 0 ? (matched.length ? 8 : 3) : Math.min(15, 6 + matchedTech.length * 3))

  // Industry /20 — design/marketing/tech/ai keywords.
  const industryKeywords = ['design', 'creative', 'marketing', 'brand', 'agency', 'studio', 'tech', 'software', 'startup', 'saas', 'ai', 'ecommerce', 'product', 'digital']
  const industryHits = industryKeywords.filter((ik) => tokenize(text).includes(ik)).length
  const industry = clampScore(industryHits === 0 ? 10 : Math.min(20, 10 + industryHits * 2))

  const total = clampScore(skill + experience + service + tech + industry)

  const whyMatch: string[] = []
  for (const sk of matched.slice(0, 6)) whyMatch.push(`${sk} ✓`)
  if (experience >= 15) whyMatch.push(`${PROFILE.yearsExperience}+ years freelance design/dev/automation experience ✓`)
  if (service >= 12) whyMatch.push('Ships design, web AND automation — a full-stack creative ✓')
  if (industry >= 12) whyMatch.push(`Matches ${getIndustryLabel(input)} space ✓`)
  if (whyMatch.length === 0) whyMatch.push('Adjacent skills; worth a targeted proposal')

  return { match: { skill, experience, service, tech, industry, total }, whyMatch, missingSkills: missing, requiredSkills: explicitSkills, matched }
}

function getIndustryLabel(input: JobMatchInput): string {
  const t = normalize(`${input.title} ${input.description} ${input.company}`)
  if (/\b(ai|automation|agent|prompt)\b/.test(t)) return 'AI/automation'
  if (/\b(design|creative|brand|ui|ux|studio|agency)\b/.test(t)) return 'design/creative'
  if (/\b(react|frontend|web|developer|saas|software)\b/.test(t)) return 'web/tech'
  if (/\b(marketing|social|content)\b/.test(t)) return 'marketing'
  return 'business'
}

export function parseYears(text: string): number | null {
  const m = text.match(/(\d+)\s*\+?\s*ye?a?r?s?/i)
  return m ? Math.min(30, Number(m[1])) : null
}

/** Tie a job record to its match on the fly (used after import). */
export function applyJobMatch(job: Omit<Job, 'match' | 'whyMatch' | 'missingSkills'>): Pick<Job, 'match' | 'whyMatch' | 'missingSkills'> {
  const r = matchJob({
    title: job.title,
    company: job.company,
    location: job.location,
    remote: job.remote,
    requiredSkills: job.requiredSkills,
    description: job.description
  })
  return { match: r.match, whyMatch: r.whyMatch, missingSkills: r.missingSkills }
}

/** Deterministic proposal draft — references only real profile material. */
export function generateJobProposal(job: Pick<Job, 'title' | 'company' | 'requiredSkills' | 'match'>, why: string[], _missing: string[]): string {
  const matched = why.filter((w) => w.endsWith('✓')).map((w) => w.replace(' ✓', ''))
  const skills = matched.length ? matched.slice(0, 4).join(', ') : 'design, web development and AI automation'
  const exp = `${PROFILE.yearsExperience}+ years freelance experience`
  const proof =
    job.requiredSkills.some((s) => /ai|automation|agent|workflow/i.test(s)) || job.match.service >= 16
      ? `Including BAKEBRIEF, an AI calling + automation system I built end-to-end (voice AI, Google Sheets + email automation, API integration).`
      : `Including modern React + TypeScript + Tailwind business sites and complete brand identity packages.`
  return `Hi [Hiring Manager],\n\nI'm ${PROFILE.name} — an AI-powered designer, web developer and automation builder with ${exp}.\n\nThis ${job.title} role at ${job.company} fits my strengths in ${skills}. ${proof}\n\nI'd love to walk you through a relevant sample. When is a good time for a call?\n\nBest,\n${PROFILE.name}\n${PROFILE.positioning}`
}
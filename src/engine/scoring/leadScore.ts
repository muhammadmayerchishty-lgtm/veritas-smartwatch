// ===========================================================================
// LEAD SCORING ENGINE — deterministic, evidence-driven, 0–100.
// Weights (from spec): Website 25 · Branding 20 · Social 20 ·
// AI Automation Opportunity 20 · Buying/Business Signals 15.
//
// Semantics: these "quality" dimensions are OPPORTUNITY dimensions. A thin or
// absent digital presence means a stronger reason to hire Mayer, so it earns
// more points. Every reason generated references only recorded findings.
// ===========================================================================
import type { Classification, Evidence, Lead, LeadScores, Quality } from '../../types'

export const LEAD_WEIGHTS = {
  website: 25,
  branding: 20,
  social: 20,
  automation: 20,
  buySignal: 15
} as const

// none/poor/fair/good/excellent -> opportunity points per dimension.
const WEBSITE_PTS: Record<Quality, number> = { none: 25, poor: 21, fair: 15, good: 9, excellent: 4 }
const BRAND_PTS: Record<Quality, number> = { none: 20, poor: 17, fair: 12, good: 7, excellent: 3 }
const SOCIAL_PTS: Record<Quality, number> = { none: 20, poor: 16, fair: 11, good: 7, excellent: 3 }
const AUTO_PTS: Record<Quality, number> = { none: 20, poor: 15, fair: 10, good: 6, excellent: 3 }

const classificationOf = (total: number): Classification => {
  if (total >= 90) return 'HOT'
  if (total >= 75) return 'HIGH'
  if (total >= 60) return 'MEDIUM'
  return 'LOW'
}

export function scoreLead(input: {
  websiteQuality: Quality
  brandingQuality: Quality
  socialQuality: Quality
  automationOpportunity: Quality
  buyingSignals: string[]
}): LeadScores {
  const website = WEBSITE_PTS[input.websiteQuality]
  const branding = BRAND_PTS[input.brandingQuality]
  const social = SOCIAL_PTS[input.socialQuality]
  const automation = AUTO_PTS[input.automationOpportunity]
  const buySignal = Math.min(15, input.buyingSignals.length * 5)
  const total = website + branding + social + automation + buySignal
  return {
    website,
    branding,
    social,
    automation,
    buySignal,
    total: Math.max(0, Math.min(100, total)),
    classification: classificationOf(total)
  }
}

export const CLASSIFICATION_LABEL: Record<Classification, string> = {
  HOT: '🔥 HOT',
  HIGH: '🟠 HIGH POTENTIAL',
  MEDIUM: '🟡 MEDIUM',
  LOW: '⚪ LOW'
}

const QUALITY_WORDS: Record<Quality, string> = {
  none: 'none',
  poor: 'poor',
  fair: 'fair',
  good: 'good',
  excellent: 'excellent'
}

/** Human-readable reason lines, each grounded in a recorded finding. */
export function describeIssues(q: {
  websiteQuality: Quality
  brandingQuality: Quality
  socialQuality: Quality
  automationOpportunity: Quality
}): string[] {
  const out: string[] = []
  if (q.websiteQuality === 'none') out.push('No website found')
  else if (q.websiteQuality === 'poor') out.push('Website: outdated / weak mobile experience')
  else if (q.websiteQuality === 'fair') out.push('Website: functional but not professional')

  if (q.brandingQuality === 'none') out.push('No visible brand identity')
  else if (q.brandingQuality === 'poor') out.push('Branding: inconsistent visual identity')
  else if (q.brandingQuality === 'fair') out.push('Branding: under-developed identity')

  if (q.socialQuality === 'none') out.push('No active social presence found')
  else if (q.socialQuality === 'poor') out.push('Social media: low-quality graphics / inconsistent posting')
  else if (q.socialQuality === 'fair') out.push('Social media: inconsistent posting cadence')

  if (q.automationOpportunity === 'none') out.push('No automated booking/order/contact workflow')
  else if (q.automationOpportunity === 'poor') out.push('Automation: minimal online flow (leads captured manually)')
  else if (q.automationOpportunity === 'fair') out.push('Automation: partial, no AI/automation tooling')
  return out
}

/** Services Mayer would pitch, derived deterministically from recorded issues. */
export function inferServices(q: {
  websiteQuality: Quality
  brandingQuality: Quality
  socialQuality: Quality
  automationOpportunity: Quality
}): string[] {
  const out: string[] = []
  const websiteIssues = q.websiteQuality === 'none' || q.websiteQuality === 'poor' || q.websiteQuality === 'fair'
  if (websiteIssues) out.push('Modern Business Website' + (q.websiteQuality === 'none' ? ' (design + build)' : ' redesign'))
  if (q.brandingQuality === 'none' || q.brandingQuality === 'poor' || q.brandingQuality === 'fair') {
    out.push('Brand refresh / identity package')
  }
  if (q.socialQuality === 'none' || q.socialQuality === 'poor' || q.socialQuality === 'fair') {
    out.push('Social media design kit & posting system')
  }
  if (q.automationOpportunity === 'none' || q.automationOpportunity === 'poor' || q.automationOpportunity === 'fair') {
    out.push('AI lead-capture / automation workflow')
  }
  return out
}

/** Full narrative used in the lead detail drawer: what/why/relevance/score. */
export function leadReasoning(lead: Lead): {
  found: string[]
  problem: string[]
  relevance: string
  offer: string[]
  strength: string
} {
  const issues = describeIssues(lead)
  const found: string[] = []
  if (lead.website && lead.website !== 'Not found') found.push(`Website: ${lead.website}`)
  if (lead.instagram !== 'Not found') found.push(`Instagram: ${lead.instagram}`)
  if (lead.linkedin !== 'Not found') found.push(`LinkedIn: ${lead.linkedin}`)
  if (found.length === 0) found.push('Basic public research only (name + industry + location)')

  const problem = issues
  const relevance = `${lead.business} (${lead.industry}) in ${lead.city || '?'}, ${lead.state || 'US'} needs exactly the output Mayer ships: ${
    lead.recommendedServices.slice(0, 2).join(' + ') || 'design, web and automation'
  }.`
  const offer = lead.recommendedServices
  const strength = `Lead score ${lead.scores.total}/100 — ${CLASSIFICATION_LABEL[lead.scores.classification]}. ${
    lead.scores.total >= 75 ? 'Acts on this soon.' : lead.scores.total >= 60 ? 'Viable prospect; needs a trigger.' : 'Keep on watchlist.'
  }`
  return { found, problem, relevance, offer, strength }
}

/** Evidence line helper. */
export function mkEvidence(fact: string, where: string, verified = true): Evidence {
  return { fact, where, verified }
}

/** Convenience export for the classification helper in other modules. */
export function classify(total: number): Classification {
  return classificationOf(total)
}

/** Debug/readable quality label. */
export function qualityLabel(q: Quality): string {
  return QUALITY_WORDS[q]
}
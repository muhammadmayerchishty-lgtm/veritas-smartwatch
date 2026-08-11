// ===========================================================================
// OUTREACH GENERATOR
// Two modes:
//   * generateOutreach(lead)          -> deterministic rules engine
//   * generateOutreachWithAI(lead)    -> Gemini variation, falls back to rules
// TRUTH RULE: messages only cite fields that were actually found on the lead
// (website, city, instagram, linkedin, recorded pain points). If the research
// recorded nothing specific, the message stays neutral — it never fabricates
// a complaint or a "I visited X" claim.
// ===========================================================================
import { PROFILE } from '../../data/profile'
import type { Lead } from '../../types'
import { aiGenerate } from '../../services/gemini'

export interface OutreachSet {
  openingLine: string
  emailSubject: string
  emailDraft: string
  linkedinConnect: string
  linkedinFollowUp: string
  shortOutreach: string
  suggestedOffer: string
}

const NAME = PROFILE.name
const NOT_FOUND = 'Not found'

/** Facts we can honestly reference. */
function observedFacts(lead: Lead): {
  hasWebsite: boolean
  domain: string
  hasInstagram: boolean
  hasLinkedin: boolean
  city: string
  state: string
  issue: string | null
  offer: string
} {
  const hasWebsite = !!lead.website && lead.website !== NOT_FOUND
  const hasInstagram = !!lead.instagram && lead.instagram !== NOT_FOUND
  const hasLinkedin = !!lead.linkedin && lead.linkedin !== NOT_FOUND
  const issue = lead.painPoints.length ? lead.painPoints[0] : null
  const offer = lead.suggestedOffer || lead.recommendedServices[0] || 'design, web and AI automation'
  return {
    hasWebsite,
    domain: hasWebsite ? lead.website.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/.*$/, '') : '',
    hasInstagram,
    hasLinkedin,
    city: lead.city || '',
    state: lead.state || '',
    issue,
    offer
  }
}

/** Honest, specific opening line built only from verified anchors. */
function buildOpening(lead: Lead, f: ReturnType<typeof observedFacts>): string {
  if (f.hasWebsite) {
    return `I came across ${lead.business} in ${f.city || 'your area'} and looked through ${f.domain}${lead.industry ? ` — great work as a ${lead.industry}` : ''}.`
  }
  if (f.hasInstagram) {
    return `I came across ${lead.business}'s Instagram${f.city ? ` in ${f.city}` : ''} and noticed the content you're putting out.`
  }
  if (f.hasLinkedin) {
    return `I found ${lead.business} on LinkedIn${f.city ? ` (${f.city})` : ''} and was impressed by the ${lead.industry || 'work'} you share.`
  }
  return `I've been researching ${lead.industry || 'local'} businesses in ${f.city || 'the USA'} and ${lead.business} stood out.`
}

export function generateOutreach(lead: Lead): OutreachSet {
  const f = observedFacts(lead)
  const opening = buildOpening(lead, f)
  const offerLine = f.offer
  const specificIssue = f.issue

  // Cold email body
  const emailDraft = `${opening}\n\n${specificIssue ? `One thing I noticed: ${specificIssue.toLowerCase()} — which is exactly where most ${lead.industry || 'businesses'} lose customers.` : `When a business like yours polishes its digital presence, the payoff shows up quickly in new customers and saved time.`}\n\nI'm ${NAME} — I help ${lead.industry || 'local businesses'} with ${offerLine.toLowerCase()}. Happy to share free ideas and relevant examples.\n\nOpen to a quick chat this week?\n\n— ${NAME}\n${PROFILE.positioning}`

  const emailSubject = specificIssue
    ? `Quick idea for ${lead.business}${f.city ? ` (${f.city})` : ''}`
    : `Polishing ${lead.business}'s online presence`

  const linkedinConnect = `${f.city ? `Hi ${lead.business} team — ` : ''}noticed your ${lead.industry || 'business'} in ${f.city || 'the US'}${specificIssue ? ` and spotted that ${specificIssue.toLowerCase()}` : ''}. I help businesses just like yours, and would love to share a no-strings idea.`

  const linkedinFollowUp = `Following up on my earlier note — happy to send 2–3 concrete ideas for ${lead.business} (no commitment). Would that be useful?`

  const shortOutreach = `${lead.business}${f.city ? `, ${f.city}` : ''} — noticed${specificIssue ? ` ${specificIssue.toLowerCase().replace(/^i\s/, '')}` : ' your online presence'} and think I could help. Happy to send a free idea.`

  const suggestedOffer = lead.suggestedOffer || `${lead.recommendedServices[0] || 'Brand refresh'} + AI lead capture`

  return {
    openingLine: opening,
    emailSubject,
    emailDraft,
    linkedinConnect,
    linkedinFollowUp,
    shortOutreach,
    suggestedOffer
  }
}

const AI_SYSTEM =
  'You are a precise outreach copywriter. RULES: only mention facts present in the EVIDENCE below. Never invent contact details, complaints, or claims of visits. If a field is "Not found", do not mention it. Keep each message short, professional, human, and specific. Return only the JSON object, no markdown.'

export async function generateOutreachWithAI(lead: Lead): Promise<OutreachSet> {
  const base = generateOutreach(lead)
  const evidence = {
    business: lead.business,
    industry: lead.industry,
    city: lead.city,
    state: lead.state,
    website: lead.website,
    instagram: lead.instagram,
    linkedin: lead.linkedin,
    painPoints: lead.painPoints,
    recommendedServices: lead.recommendedServices
  }
  const prompt = `Write personalized outreach for ${PROFILE.name}, an AI-powered designer + web developer + AI automation builder, targeting this business.\n\nEVIDENCE:\n${JSON.stringify(evidence, null, 2)}\n\nReturn JSON with keys: openingLine, emailSubject, emailDraft, linkedinConnect, linkedinFollowUp, shortOutreach, suggestedOffer. suggestedOffer must be concrete (e.g. "Modern Business Website + AI Lead Capture System").`
  const res = await aiGenerate({ system: AI_SYSTEM, prompt })
  if (!res.ok || !res.text) return base
  try {
    const parsed = JSON.parse(extractJson(res.text))
    const fallback = (v: unknown, d: string) => (typeof v === 'string' && v.trim() ? v : d)
    return {
      openingLine: fallback(parsed.openingLine, base.openingLine),
      emailSubject: fallback(parsed.emailSubject, base.emailSubject),
      emailDraft: fallback(parsed.emailDraft, base.emailDraft),
      linkedinConnect: fallback(parsed.linkedinConnect, base.linkedinConnect),
      linkedinFollowUp: fallback(parsed.linkedinFollowUp, base.linkedinFollowUp),
      shortOutreach: fallback(parsed.shortOutreach, base.shortOutreach),
      suggestedOffer: fallback(parsed.suggestedOffer, base.suggestedOffer)
    }
  } catch {
    return base
  }
}

function extractJson(text: string): string {
  const a = text.indexOf('{')
  const b = text.lastIndexOf('}')
  return a >= 0 && b > a ? text.slice(a, b + 1) : text
}
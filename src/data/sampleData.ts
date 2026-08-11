// ===========================================================================
// DEMO / SAMPLE DATA — every row is stamped source:'sample', status:'SAMPLE',
// and uses clearly non-real contact info (".test" domains, "Not found" for
// contact fields) so nothing here can ever be mistaken for a real lead.
// A one-click wipe removes it. Load via Settings -> Data or the agent demo flow.
// ===========================================================================
import type { Evidence, Job, Lead, Quality } from '../types'
import { PROFILE } from './profile'
import { generateOutreach } from '../engine/outreach/generate'
import { describeIssues, inferServices, scoreLead } from '../engine/scoring/leadScore'
import { generateJobProposal, matchJob } from '../engine/scoring/jobMatch'
import { uid } from '../utils/id'

interface SampleLeadInput {
  business: string
  industry: string
  city: string
  state: string
  website: string
  email?: string
  instagram?: string
  websiteQuality: Quality
  brandingQuality: Quality
  socialQuality: Quality
  automationOpportunity: Quality
  buyingSignals: string[]
}

function makeLead(input: SampleLeadInput): Lead {
  const scores = scoreLead({
    websiteQuality: input.websiteQuality,
    brandingQuality: input.brandingQuality,
    socialQuality: input.socialQuality,
    automationOpportunity: input.automationOpportunity,
    buyingSignals: input.buyingSignals
  })
  const painPoints = describeIssues(input)
  const recommendedServices = inferServices(input)
  const evidence: Evidence[] = [
    { fact: input.website === 'Not found' ? 'No website discovered' : `Website checked: ${input.website}`, where: 'sample dataset', verified: false },
    { fact: `Website quality observed: ${input.websiteQuality}`, where: 'sample dataset', verified: false },
    { fact: `Branding quality observed: ${input.brandingQuality}`, where: 'sample dataset', verified: false },
    { fact: `Social media quality observed: ${input.socialQuality}`, where: 'sample dataset', verified: false }
  ]
  const base: Lead = {
    id: uid('sample'),
    business: input.business,
    industry: input.industry,
    city: input.city,
    state: input.state,
    website: input.website,
    email: input.email ?? 'Not found',
    phone: 'Not found',
    linkedin: 'Not found',
    instagram: input.instagram ?? 'Not found',
    source: 'sample',
    status: 'SAMPLE',
    websiteQuality: input.websiteQuality,
    brandingQuality: input.brandingQuality,
    socialQuality: input.socialQuality,
    automationOpportunity: input.automationOpportunity,
    buyingSignals: input.buyingSignals,
    scores,
    painPoints,
    recommendedServices,
    openingLine: '',
    emailSubject: '',
    emailDraft: '',
    linkedinConnect: '',
    linkedinFollowUp: '',
    shortOutreach: '',
    suggestedOffer: recommendedServices[0] ?? '',
    evidence,
    dateFound: new Date().toISOString(),
    dateModified: new Date().toISOString()
  }
  const o = generateOutreach(base)
  return { ...base, ...o }
}

export function buildSampleLeads(): Lead[] {
  return [
    makeLead({
      business: 'Bloom & Basil Bakery',
      industry: 'Bakeries',
      city: 'Austin',
      state: 'TX',
      website: 'Not found',
      websiteQuality: 'none',
      brandingQuality: 'none',
      socialQuality: 'poor',
      automationOpportunity: 'none',
      buyingSignals: [
        'High local search demand with no website to capture it',
        'Competitors already offer online ordering',
        'Active social following with no booking funnel'
      ]
    }),
    makeLead({
      business: 'Legacy & Oak Law',
      industry: 'Law firms',
      city: 'Los Angeles',
      state: 'CA',
      website: 'legacyoaklaw.test',
      email: 'Not found',
      websiteQuality: 'poor',
      brandingQuality: 'poor',
      socialQuality: 'none',
      automationOpportunity: 'none',
      buyingSignals: ['More inquiries than they can handle — no intake automation', 'Hiring a marketing assistant']
    }),
    makeLead({
      business: 'Summit Peak Gym',
      industry: 'Gyms',
      city: 'Austin',
      state: 'TX',
      website: 'summitpeakgym.test',
      websiteQuality: 'poor',
      brandingQuality: 'fair',
      socialQuality: 'poor',
      automationOpportunity: 'none',
      buyingSignals: ['Expanding to a second location', 'Runs seasonal membership campaigns']
    }),
    makeLead({
      business: 'Brightleaf Dental',
      industry: 'Dental clinics',
      city: 'Miami',
      state: 'FL',
      website: 'Not found',
      websiteQuality: 'none',
      brandingQuality: 'fair',
      socialQuality: 'fair',
      automationOpportunity: 'none',
      buyingSignals: ['No online booking discovered']
    }),
    makeLead({
      business: 'Golden Coast Salon',
      industry: 'Salons',
      city: 'Los Angeles',
      state: 'CA',
      website: 'Not found',
      websiteQuality: 'none',
      brandingQuality: 'fair',
      socialQuality: 'poor',
      automationOpportunity: 'none',
      buyingSignals: []
    }),
    makeLead({
      business: 'Crestline Realty Group',
      industry: 'Real estate agencies',
      city: 'Miami',
      state: 'FL',
      website: 'crestlinerealty.test',
      websiteQuality: 'fair',
      brandingQuality: 'fair',
      socialQuality: 'fair',
      automationOpportunity: 'poor',
      buyingSignals: ['Growing listing inventory', 'No automated lead follow-up']
    }),
    makeLead({
      business: 'Fable Fitness Studio',
      industry: 'Fitness studios',
      city: 'New York',
      state: 'NY',
      website: 'fablefitness.test',
      websiteQuality: 'good',
      brandingQuality: 'fair',
      socialQuality: 'good',
      automationOpportunity: 'fair',
      buyingSignals: ['Investing in a premium brand refresh this quarter']
    }),
    makeLead({
      business: 'Harbor & Vine',
      industry: 'Restaurants',
      city: 'Chicago',
      state: 'IL',
      website: 'harborandvine.test',
      websiteQuality: 'poor',
      brandingQuality: 'good',
      socialQuality: 'fair',
      automationOpportunity: 'none',
      buyingSignals: []
    }),
    makeLead({
      business: 'Thorndike & Grey Agency',
      industry: 'Agencies',
      city: 'New York',
      state: 'NY',
      website: 'thorndikegrey.test',
      websiteQuality: 'good',
      brandingQuality: 'excellent',
      socialQuality: 'good',
      automationOpportunity: 'fair',
      buyingSignals: []
    })
  ]
}

function makeJob(input: {
  title: string
  company: string
  location: string
  remote: string
  requiredSkills: string[]
  description: string
}): Job {
  const r = matchJob({
    title: input.title,
    company: input.company,
    location: input.location,
    remote: input.remote,
    requiredSkills: input.requiredSkills,
    description: input.description
  })
  return {
    id: uid('sample'),
    title: input.title,
    company: input.company,
    location: input.location,
    remote: input.remote,
    url: '',
    source: 'sample',
    postedDate: 'Not found',
    requiredSkills: r.requiredSkills,
    description: input.description,
    match: r.match,
    whyMatch: r.whyMatch,
    missingSkills: r.missingSkills,
    suggestedApproach:
      r.match.total >= 85
        ? 'Apply within 24h with the tailored proposal; lead with the strongest matched sample.'
        : r.match.total >= 60
          ? 'Apply with the tailored proposal and address 1 missing skill honestly in the cover note.'
          : 'Skip unless you can clearly sell adjacent strengths; otherwise one-off application.',
    proposalDraft: generateJobProposal(
      { title: input.title, company: input.company, requiredSkills: input.requiredSkills, match: r.match },
      r.whyMatch,
      r.missingSkills
    ),
    status: 'Matched',
    dateFound: new Date().toISOString()
  }
}

export function buildSampleJobs(): Job[] {
  return [
    makeJob({
      title: 'AI Automation Specialist',
      company: 'OpsLoop',
      location: 'Remote (US)',
      remote: 'Remote',
      requiredSkills: ['AI automation', 'Workflow automation', 'API Integration', 'Prompt Engineering', 'Google Sheets'],
      description: 'Build AI agents and automation workflows for US ops teams. Design agent flows, integrate APIs, automate Google Sheets and email pipelines.'
    }),
    makeJob({
      title: 'React Frontend Developer',
      company: 'Pinegrid SaaS',
      location: 'Remote (US)',
      remote: 'Remote',
      requiredSkills: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'API Integration'],
      description: 'Ship the marketing site and product UI for a B2B SaaS startup. Component library, responsive layouts, landing page optimization.'
    }),
    makeJob({
      title: 'Brand Identity Designer',
      company: 'Aurora Health Co.',
      location: 'Remote (US)',
      remote: 'Remote',
      requiredSkills: ['Brand identity', 'Logo Design', 'Graphic Design', 'Figma'],
      description: 'Craft the visual identity, logo and brand guidelines for a US health brand. Collaboration with a remote creative team.'
    }),
    makeJob({
      title: 'Graphic Designer — Esports',
      company: 'Velocity Esports',
      location: 'Los Angeles, CA',
      remote: 'Hybrid',
      requiredSkills: ['Graphic Design', 'Social Media Design', 'Motion Graphics'],
      description: 'Design social creative, match graphics and campaign assets for a competitive gaming org. Fast turnaround, community-first style.'
    }),
    makeJob({
      title: 'Website Designer',
      company: 'Fieldstone Dental',
      location: 'Miami, FL',
      remote: 'On-site',
      requiredSkills: ['Web Design', 'Responsive Design', 'WordPress'],
      description: 'Redesign and maintain the clinic website and booking experience. Needs fast, conversion-focused web design.'
    }),
    makeJob({
      title: 'UI/UX Designer',
      company: 'Kitewear',
      location: 'Austin, TX',
      remote: 'Hybrid',
      requiredSkills: ['UI Design', 'UX Design', 'Prototyping'],
      description: 'Product design for a fashion e-commerce startup — user flows, wireframes and polished UI for web and mobile.'
    })
  ]
}

export { PROFILE }
export const SAMPLE_DISCLAIMER =
  'These are demonstration rows (status SAMPLE, ".test" domains, "Not found" contact info). Nothing here is a real business lead or job. Use the wipe button to remove them.'
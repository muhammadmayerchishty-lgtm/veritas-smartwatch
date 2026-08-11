// ===========================================================================
// MAYER AI BUSINESS AGENT — shared domain types
// ===========================================================================

export type Quality = 'none' | 'poor' | 'fair' | 'good' | 'excellent'

export type LeadSource = 'sample' | 'pasted' | 'csv' | 'manual' | 'gemini-analysis' | 'agent-run'

export type LeadStatus =
  | 'SAMPLE'
  | 'New'
  | 'Analyzed'
  | 'READY TO SEND'
  | 'Contacted'
  | 'Sent'
  | 'Not a fit'

export type Classification = 'HOT' | 'HIGH' | 'MEDIUM' | 'LOW'

/** A single verifiable fact found during research, with where it came from. */
export interface Evidence {
  fact: string
  where: string // e.g. "website homepage", "Instagram bio", "pasted research"
  verified: boolean
}

/** Computed scores for a 100-point lead. 25/20/20/20/15 weights. */
export interface LeadScores {
  website: number
  branding: number
  social: number
  automation: number
  buySignal: number
  total: number
  classification: Classification
}

export interface Lead {
  id: string
  business: string
  industry: string
  city: string
  state: string
  website: string
  /** Contact fields default to "Not found" and are ONLY set from verified evidence. */
  email: string
  phone: string
  linkedin: string
  instagram: string
  source: LeadSource
  status: LeadStatus

  // Evidence-based quality observations (drive the scoring engine).
  websiteQuality: Quality
  brandingQuality: Quality
  socialQuality: Quality
  automationOpportunity: Quality
  buyingSignals: string[]

  // Filled by the scoring engine.
  scores: LeadScores
  painPoints: string[]
  recommendedServices: string[]

  // Outreach artifacts.
  openingLine: string
  emailSubject: string
  emailDraft: string
  linkedinConnect: string
  linkedinFollowUp: string
  shortOutreach: string
  suggestedOffer: string

  evidence: Evidence[]
  dateFound: string
  dateModified: string
}

export type JobSource = 'sample' | 'pasted' | 'csv' | 'gemini-analysis' | 'agent-run'
export type JobStatus = 'New' | 'Matched' | 'Applied' | 'Interested' | 'Not a fit'

export interface JobMatch {
  skill: number
  experience: number
  service: number
  tech: number
  industry: number
  total: number
}

export interface Job {
  id: string
  title: string
  company: string
  location: string
  remote: string // "Remote" | "Hybrid" | "On-site" | "Unknown"
  url: string
  source: JobSource
  postedDate: string // "Not found" if unknown
  requiredSkills: string[]
  description: string
  match: JobMatch
  whyMatch: string[]
  missingSkills: string[]
  suggestedApproach: string
  proposalDraft: string
  status: JobStatus
  dateFound: string
}

export interface Company {
  id: string
  name: string
  domain: string
  industry: string
  city: string
  state: string
  linkedinUrl: string
  publicPage: boolean
  notes: string
  foundVia: string
  leadIds: string[]
  dateFound: string
}

export interface AutonomousConfig {
  enabled: boolean
  /** e.g. "daily" | "twice-daily" | "hourly" — descriptive for now. */
  frequency: string
  /** Hard rule: outbound is ALWAYS prepared, never auto-sent. */
  prepareOnly: true
}

export interface SettingsState {
  profileName: string
  tagline: string
  emailTarget: string
  niches: string[]
  researchCities: string[]
  researchStates: string[]
  geminiModel: string
  sheetsBridgeUrl: string
  sheetsToken: string
  autonomous: AutonomousConfig
  lastRun: string // ISO
  nextRun: string // ISO
  counters: {
    leadsFound: number
    jobsFound: number
    emailsDrafted: number
    businessesResearched: number
    errors: number
  }
  showDemoHint: boolean
}

export type LogLevel = 'info' | 'warning' | 'error' | 'success'

export interface LogEntry {
  id: string
  ts: string
  level: LogLevel
  message: string
  source?: string
}

export interface AgentProgress {
  running: boolean
  stepIndex: number
  totalSteps: number
  stepLabel: string
  cancelledAt: string | null
}

export interface ApiStatus {
  ok: boolean
  aiConfigured: boolean
  aiModel: string | null
  sheetsConfigured: boolean
  emailBridgeConfigured: boolean
  mode: string
  checking: boolean
  lastChecked: string | null
}

export interface DailyReport {
  generatedAt: string
  title: string
  stats: {
    totalLeads: number
    hotLeads: number
    highLeads: number
    mediumLeads: number
    lowLeads: number
    jobsFound: number
    readyToSend: number
  }
  topLeads: Lead[]
  topJobs: Job[]
  hotLeads: Lead[]
  bestMatches: Job[]
  recommendedActions: string[]
  markdown: string
}

export interface DigitalOpportunityReport {
  business: string
  industry: string
  problems: string[]
  opportunity: string
  suggestedOffer: string
  recommendedServices: string[]
  leadScoreEstimate: number
  classification: Classification
}
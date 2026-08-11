// ===========================================================================
// SOURCE OF TRUTH — Mayer's professional profile.
// Every matcher, scorer and outreach generator reads from here. If you update
// your skills/services, update THIS file (or the Settings -> Profile page).
// ===========================================================================

export const PROFILE = {
  name: 'Muhammad Mayer Chishty',
  positioning: 'AI-Powered Graphic Designer | Brand Identity Designer | Web Developer | AI Automation Builder',
  tagline: 'Find Better Clients. Discover Better Opportunities. Build Smarter.',
  emailTarget: 'muhammadmayerchishty@gmail.com',
  yearsExperience: 5,
  summary:
    'Freelance AI-powered graphic & brand identity designer, web developer and AI automation builder with 5+ years experience including graphic design for the PUBG Mobile community/esports creative, international and remote work, and building the BAKEBRIEF AI calling agent & automation system.',

  // Core services offered — the "recommended services" pool for leads.
  services: [
    'AI Graphic Design',
    'Brand Identity Design',
    'Logo Design',
    'Social Media Design',
    'Presentation Design',
    '3D Design & Mockups',
    'Visual Design',
    'UI/UX Design',
    'Website Development',
    'Responsive Website Design',
    'Landing Page Optimisation',
    'API Integration',
    'AI Agents',
    'Voice AI Systems',
    'Prompt Engineering',
    'AI Tools Integration',
    'Automation Workflows',
    'Google Sheets Automation',
    'Email Automation',
    'Business Process Automation'
  ],

  // Technology stack — used by the job matcher's tech dimension.
  techStack: [
    'React',
    'React.js',
    'TypeScript',
    'JavaScript',
    'Tailwind CSS',
    'Vite',
    'HTML',
    'CSS',
    'Node.js',
    'API Integration',
    'Google Sheets API',
    'Gemini API',
    'AI Agents',
    'Voice AI'
  ],

  // Flat skill keyword list — used for keyword overlap on job matching.
  skills: [
    'graphic design',
    'ai graphic design',
    'brand identity',
    'branding',
    'logo design',
    'social media design',
    'visual design',
    'presentation design',
    '3d design',
    'mockups',
    'ui design',
    'ux design',
    'ui/ux',
    'web design',
    'responsive design',
    'landing page',
    'website development',
    'frontend development',
    'web development',
    'react',
    'typescript',
    'tailwind css',
    'vite',
    'api integration',
    'ai agents',
    'voice ai',
    'automation',
    'workflow automation',
    'ai automation',
    'prompt engineering',
    'ai integration',
    'no-code automation',
    'business automation',
    'google sheets automation',
    'email automation'
  ],

  // Keywords for the job search engine (user-configurable).
  defaultJobKeywords: [
    'Graphic Designer',
    'AI Graphic Designer',
    'Brand Designer',
    'Brand Identity Designer',
    'Logo Designer',
    'Social Media Designer',
    'Visual Designer',
    'Creative Designer',
    'Presentation Designer',
    '3D Designer',
    'Web Designer',
    'UI Designer',
    'UI/UX Designer',
    'React Developer',
    'Frontend Developer',
    'Website Designer',
    'Web Developer',
    'AI Automation Specialist',
    'AI Automation',
    'AI Agent Developer',
    'AI Workflow Automation',
    'Prompt Engineer',
    'AI Integration',
    'No-Code Automation',
    'Business Automation'
  ],

  // Proof points / portfolio — the verifiable "why hire me" material.
  portfolio: [
    {
      name: 'BAKEBRIEF — AI Calling Agent & Automation System',
      points: [
        'AI voice agent with natural spoken conversations',
        'Customer order taking over the phone',
        'Website integration',
        'Google Sheets automation',
        'Email automation',
        'API integration',
        'Automated order logging',
        'Automated email notifications',
        '24/7 order coverage'
      ]
    },
    {
      name: 'ORION ABA Pakistan — branding & digital content',
      points: ['Brand identity design', 'Digital content design']
    },
    {
      name: 'PUBG Mobile community/esports creative',
      points: ['Esports & gaming creative design']
    },
    {
      name: 'Modern React business websites',
      points: ['React + TypeScript + Tailwind CSS + Vite', 'Responsive, high-converting builds']
    },
    {
      name: 'Brand identity packages',
      points: ['Logo, brand guidelines, social kit, presentation design']
    }
  ]
} as const

export type Profile = typeof PROFILE

/** Flat keyword set for quick matching. */
export const PROFILE_KEYWORDS: readonly string[] = PROFILE.skills

export const APP_NAME = 'MAYER AI BUSINESS AGENT'
export const APP_TAGLINE = 'Find Better Clients. Discover Better Opportunities. Build Smarter.'
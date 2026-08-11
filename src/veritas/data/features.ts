export interface VeritasFeature {
  id: string
  index: string
  name: string
  system: string
  tagline: string
  description: string
}

/** Fictional VERITAS technology — wellness & fitness features, not medical devices. */
export const FEATURES: VeritasFeature[] = [
  {
    id: 'pulse',
    index: '01',
    name: 'VERITAS PULSE',
    system: 'Optical heart-rate architecture',
    tagline: 'Know your rhythm.',
    description:
      'An optical sensor array samples your pulse up to every second. During training it keeps pace; at rest it stays out of the way. The data belongs to you — on the watch, never silently in the cloud.',
  },
  {
    id: 'sense',
    index: '02',
    name: 'VERITAS SENSE',
    system: 'Wellness insight engine',
    tagline: 'Read the room inside you.',
    description:
      'Sense fuses heart, motion and sleep signals into a single daily readiness line. It doesn’t lecture — it surfaces the trend, so you can decide what your body has room for.',
  },
  {
    id: 'motion',
    index: '03',
    name: 'VERITAS MOTION',
    system: 'Six-axis movement tracking',
    tagline: 'Move with intent.',
    description:
      'A six-axis sensor suite counts steps, cadence, elevation and recovery windows across dozens of sports — automatically, with no workout selected first.',
  },
  {
    id: 'guard',
    index: '04',
    name: 'VERITAS GUARD',
    system: 'Personal safety layer',
    tagline: 'The watch that calls for you.',
    description:
      'Guard detects a hard fall and can place a call to a contact you choose. In an emergency, press and hold to broadcast your location. Always opt-in, always yours to disarm.',
  },
  {
    id: 'focus',
    index: '05',
    name: 'VERITAS FOCUS',
    system: 'Attention management',
    tagline: 'Clear the noise.',
    description:
      'Focus quiets notifications and marks a single window of uninterrupted work. The watch becomes a quiet instrument — time, breathing and the task at hand.',
  },
  {
    id: 'sleep',
    index: '06',
    name: 'VERITAS SLEEP',
    system: 'Overnight recovery analysis',
    tagline: 'Rest is engineered too.',
    description:
      'Sleep maps your stages across the night and scores recovery by morning. Gentle, no disruptive alarms — a wake window that respects where you are in your cycle.',
  },
  {
    id: 'air',
    index: '07',
    name: 'VERITAS AIR',
    system: 'Environmental awareness',
    tagline: 'Sense the unseen.',
    description:
      'Air tracks temperature, humidity and altitude around you, and warns when conditions drift outside your usual range — for runners, climbers and travellers.',
  },
  {
    id: 'link',
    index: '08',
    name: 'VERITAS LINK',
    system: 'Smartphone connection',
    tagline: 'Your watch, on your terms.',
    description:
      'Link pairs with your phone for calls, messages, maps and payments. Private by design — notifications are mirrored, not harvested.',
  },
]

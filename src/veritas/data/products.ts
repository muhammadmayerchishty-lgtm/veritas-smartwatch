export interface VeritasProduct {
  id: string
  name: string
  grade: string
  tagline: string
  description: string
  price: string
  caseFinish: string
  display: string
  battery: string
  sensors: string
  connectivity: string
  waterResistance: string
  straps: string[]
  weight: string
  accent: string
}

/** Fictional concept models for the VERITAS house. */
export const PRODUCTS: VeritasProduct[] = [
  {
    id: 'one',
    name: 'VERITAS ONE',
    grade: 'The Essential',
    tagline: 'Precision, distilled.',
    description:
      'The point of entry to the VERITAS house. A lightweight obsidian case, a razor-clear display and the complete pulse-and-sense suite — everything you need, nothing you don’t.',
    price: 'USD 899',
    caseFinish: 'Obsidian aluminium',
    display: '38mm AMOLED, 2500 nits, 60 Hz',
    battery: 'Up to 2 days typical',
    sensors: 'Pulse, Motion, Sleep, Air',
    connectivity: 'Bluetooth 5.4, NFC',
    waterResistance: '5 ATM',
    straps: ['Obsidian Sport', 'Classic Leather', 'Performance Band'],
    weight: '39 g',
    accent: 'Brass',
  },
  {
    id: 'pro',
    name: 'VERITAS PRO',
    grade: 'The Flagship',
    tagline: 'Everything, measured.',
    description:
      'The most complete VERITAS. Brushed titanium, a grain-corrected sapphire glass and the full sensor architecture — built for the ones who track the numbers behind the numbers.',
    price: 'USD 1,299',
    caseFinish: 'Brushed titanium',
    display: '42mm AMOLED, 3000 nits, 120 Hz',
    battery: 'Up to 4 days typical',
    sensors: 'Pulse, Sense, Motion, Guard, Focus, Sleep, Air, Link',
    connectivity: 'Bluetooth 5.4, Wi-Fi 6, NFC',
    waterResistance: '10 ATM',
    straps: ['Titanium Link', 'Obsidian Sport', 'Classic Leather', 'Performance Band'],
    weight: '47 g',
    accent: 'Brass',
  },
  {
    id: 'titanium',
    name: 'VERITAS TITANIUM',
    grade: 'The Atelier',
    tagline: 'An instrument, not an accessory.',
    description:
      'The limited atelier edition. Forged titanium, hand-finished lugs and a sapphire dome polished over three days. Commissioned in small numbers, delivered in a signed wooden case.',
    price: 'USD 1,999',
    caseFinish: 'Forged titanium, hand-finished',
    display: '42mm AMOLED, 3000 nits, 120 Hz, sapphire dome',
    battery: 'Up to 5 days typical',
    sensors: 'Full VERITAS sensor architecture',
    connectivity: 'Bluetooth 5.4, Wi-Fi 6, NFC',
    waterResistance: '10 ATM',
    straps: ['Titanium Link', 'Classic Leather'],
    weight: '41 g',
    accent: 'Brass',
  },
]

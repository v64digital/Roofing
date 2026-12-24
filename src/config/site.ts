

export const siteConfig = {
  name: 'Oceanic Roofing',
  legalName: '', 
  tagline: 'A stronger roof. A more confident home.',
  market: 'United States',
  language: 'en-US',

  contact: {
    phoneDisplay: '+1 825-394-2382',
    phoneE164: '18253942382',
    whatsappE164Digits: '2348071038973', 
    email: 'info@v64digital.com',
    streetAddress: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
  },

  
  serviceAreas: [] as { slug: string; name: string; state?: string; summary?: string }[],

  
  socialLinks: [
    { label: 'TikTok', href: 'https://www.tiktok.com/@v64digital0' },
    { label: 'Facebook', href: 'https://www.facebook.com/V64digital' },
    { label: 'YouTube', href: 'https://www.youtube.com/@V64digital' },
    { label: 'Instagram', href: 'https://www.tiktok.com/@v64digital0' },
    { label: 'LinkedIn', href: 'https://www.tiktok.com/@v64digital0' },
    { label: 'X', href: 'https://www.tiktok.com/@v64digital0' },
    { label: 'Pinterest', href: 'https://www.tiktok.com/@v64digital0' },
    { label: 'Threads', href: 'https://www.tiktok.com/@v64digital0' },
    { label: 'Telegram', href: 'https://www.tiktok.com/@v64digital0' },
    { label: 'Reddit', href: 'https://www.tiktok.com/@v64digital0' },
    { label: 'Snapchat', href: 'https://www.tiktok.com/@v64digital0' },
  ] as { label: string; href: string }[],

  developer: {
    name: 'V64 Digital',
    domain: 'V64Digital.com',
    url: 'https://v64digital.com',
    image: '/images/v64-digital.jpg',
  },

  
  images: {
    hero: '/images/roofing-hero.jpg',
    approach: '/images/roofing-approach.jpg',
    stormPanel: '/images/roofing-storm-panel.jpg',
    stormLeak: '/images/roofing-storm-leak.png',
    aboutTeam: '/images/roofing-about-team.jpg',
    serviceReplacement: '/images/roofing-service-replacement.jpg',
    serviceRepair: '/images/roofing-service-repair.webp',
    serviceInspection: '/images/roofing-service-inspection.jpg',
    project: '/images/roofing-project.webp',
    gutters: '/images/roofing-gutters.png',
    commercial: '/images/roofing-commercial.png',
  },

  
  hours: '',

  
  proposedServices: [
    { slug: 'roof-replacement', name: 'Roof Replacement', published: false },
    { slug: 'roof-repair', name: 'Roof Repair', published: false },
    { slug: 'roof-inspection', name: 'Roof Inspection', published: false },
    { slug: 'storm-damage', name: 'Storm Damage Assessment', published: false },
    { slug: 'residential-roofing', name: 'Residential Roofing', published: false },
    { slug: 'commercial-roofing', name: 'Commercial Roofing', published: false },
    { slug: 'gutters', name: 'Gutters', published: false },
  ],

  
  projects: [] as {
    slug: string
    title: string
    city?: string
    state?: string
    summary?: string
    materials?: string
    year?: string
  }[],
} as const

export type SiteConfig = typeof siteConfig


export function getWhatsAppUrl(prefill?: string): string | null {
  const digits = siteConfig.contact.whatsappE164Digits?.replace(/\D/g, '')
  if (!digits) return null
  const base = `https://wa.me/${digits}`
  if (prefill) return `${base}?text=${encodeURIComponent(prefill)}`
  return base
}


export function getPhoneHref(): string | null {
  const e164 = siteConfig.contact.phoneE164?.replace(/\D/g, '')
  if (!e164) return null
  return `tel:+${e164}`
}


export function getEmailHref(): string | null {
  const email = siteConfig.contact.email?.trim()
  if (!email) return null
  return `mailto:${email}`
}

export function hasPublicContact(): boolean {
  return Boolean(
    siteConfig.contact.phoneDisplay ||
      siteConfig.contact.whatsappE164Digits ||
      siteConfig.contact.email
  )
}


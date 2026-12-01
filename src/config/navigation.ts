

export type NavItem = {
  label: string
  href: string
  children?: { label: string; href: string; description?: string }[]
}

export const primaryNav: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Roofing Services',
    href: '/roofing-services',
    children: [
      { label: 'Services Overview', href: '/roofing-services', description: 'What we can help with' },
      { label: 'Roof Replacement', href: '/roof-replacement', description: 'Full system replacement' },
      { label: 'Roof Repair', href: '/roof-repair', description: 'Targeted repairs' },
      { label: 'Roof Inspection', href: '/roof-inspection', description: 'Assessment & reporting' },
      { label: 'Storm Damage', href: '/storm-damage', description: 'Leak & storm guidance' },
      { label: 'Roof Types', href: '/roof-types', description: 'Material education' },
      { label: 'Residential', href: '/residential-roofing', description: 'Homes & multi-family' },
      { label: 'Commercial', href: '/commercial-roofing', description: 'Business properties' },
    ],
  },
  { label: 'Projects', href: '/projects' },
  { label: 'Our Process', href: '/our-process' },
  { label: 'Service Areas', href: '/service-areas' },
  { label: 'Resources', href: '/roofing-resources' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]


export const footerShortcuts = [
  { label: 'Home', href: '/', icon: 'home' as const },
  { label: 'Services', href: '/roofing-services', icon: 'layers' as const },
  { label: 'Projects', href: '/projects', icon: 'images' as const },
  { label: 'Estimate', href: '/request-estimate', icon: 'clipboard' as const },
  { label: 'Contact', href: '/contact', icon: 'message' as const },
] as const

export const footerColumns = [
  {
    title: 'Services',
    links: [
      { label: 'Roofing Services', href: '/roofing-services' },
      { label: 'Roof Replacement', href: '/roof-replacement' },
      { label: 'Roof Repair', href: '/roof-repair' },
      { label: 'Roof Inspection', href: '/roof-inspection' },
      { label: 'Storm Damage', href: '/storm-damage' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Our Process', href: '/our-process' },
      { label: 'Projects', href: '/projects' },
      { label: 'Service Areas', href: '/service-areas' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Roofing Resources', href: '/roofing-resources' },
      { label: 'FAQs', href: '/faqs' },
      { label: 'Roof Types', href: '/roof-types' },
      { label: 'Request Estimate', href: '/request-estimate' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Accessibility', href: '/accessibility' },
    ],
  },
]

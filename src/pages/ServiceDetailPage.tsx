import { Link } from '../utils/router'
import { usePageMeta } from '../utils/router'
import { SiteImage } from '../components/ui/SiteImage'
import { Icon } from '../components/ui/Icon'

export type ServiceDetailContent = {
  slug: string
  title: string
  metaDescription: string
  intro: string
  needTitle: string
  needBody: string[]
  assessmentTitle: string
  assessmentItems: string[]
  processNote: string
  related: { label: string; href: string }[]
  disclaimer?: string
}

export function ServiceDetailPage({ content }: { content: ServiceDetailContent }) {
  usePageMeta(content.title, content.metaDescription)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <Link to="/roofing-services">Services</Link>
            <span className="breadcrumb-sep">/</span>
            <span>{content.title}</span>
          </nav>
          <h1>{content.title}</h1>
          <p style={{ maxWidth: '40rem', fontSize: 'var(--text-lg)' }}>{content.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div>
            <h2>{content.needTitle}</h2>
            {content.needBody.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {content.disclaimer && (
              <p className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                {content.disclaimer}
              </p>
            )}
          </div>
          <SiteImage id={`service-${content.slug}`} aspect="4/3" />
        </div>
      </section>

      <section className="section" style={{ background: 'rgba(10, 29, 54, 0.35)' }}>
        <div className="container">
          <h2>{content.assessmentTitle}</h2>
          <ul style={{ maxWidth: '40rem' }}>
            {content.assessmentItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p style={{ marginTop: 'var(--space-6)' }}>{content.processNote}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="mb-6">Related</h2>
          <div className="grid-3">
            {content.related.map((r) => (
              <Link key={r.href} to={r.href} className="service-card glass card-lift">
                <h3 style={{ fontSize: 'var(--text-base)' }}>{r.label}</h3>
                <span className="card-link">
                  View <Icon name="arrow-right" size={16} decorative />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="cta-band glass-elevated rainbow-edge">
            <h2>Request an estimate</h2>
            <p>Share details about your property and what you would like assessed.</p>
            <Link to="/request-estimate" className="btn btn-primary btn-lg">
              Request an Estimate
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export const roofReplacement: ServiceDetailContent = {
  slug: 'roof-replacement',
  title: 'Roof Replacement',
  metaDescription:
    'Roof replacement guidance from Oceanic Roofing — when full system replacement may be the practical path.',
  intro:
    'A full roof replacement is a significant project. We help you understand when repair is no longer practical and what a replacement scope typically includes.',
  needTitle: 'When replacement is often considered',
  needBody: [
    'Widespread wear, repeated leaks, aging underlayment, or structural concerns identified during inspection can lead owners toward replacement rather than ongoing patchwork.',
    'Age alone is not a universal rule — condition, prior work, ventilation, and local climate all matter. A clear inspection report is the starting point.',
  ],
  assessmentTitle: 'What a replacement conversation may cover',
  assessmentItems: [
    'Overall condition of the existing system and decking',
    'Ventilation and drainage considerations',
    'Material category options at a high level',
    'Sequence of work and site logistics',
    'Disposal and cleanup expectations',
  ],
  processNote:
    'Exact materials, warranties, and timelines are confirmed for each project after scope is defined. We do not publish universal lifespan or energy-savings claims.',
  related: [
    { label: 'Roof Repair', href: '/roof-repair' },
    { label: 'Roof Inspection', href: '/roof-inspection' },
    { label: 'Roof Types', href: '/roof-types' },
  ],
  disclaimer:
    'Service availability requires owner confirmation. This page is a template pending verified offerings.',
}

export const roofRepair: ServiceDetailContent = {
  slug: 'roof-repair',
  title: 'Roof Repair',
  metaDescription: 'Roof repair services — targeted work for leaks, damaged sections, and weather-related issues.',
  intro:
    'Not every problem requires a full replacement. Targeted repairs can address leaks, damaged shingles or panels, flashing failures, and localized storm damage when the rest of the system is sound.',
  needTitle: 'Common repair situations',
  needBody: [
    'Isolated leaks around penetrations, valleys, or eaves; missing or broken materials after wind; and deteriorated flashing are frequent reasons owners seek repair.',
    'A repair is most effective when the surrounding system has remaining useful life. An inspection helps determine whether repair or broader work is the better investment.',
  ],
  assessmentTitle: 'What repair assessment may include',
  assessmentItems: [
    'Locating the source of water intrusion where possible',
    'Condition of adjacent materials and underlayment',
    'Flashing and penetration details',
    'Whether temporary protection is appropriate until permanent work',
  ],
  processNote:
    'We do not guarantee leak-free outcomes in all conditions. Complex moisture paths sometimes require staged diagnosis.',
  related: [
    { label: 'Roof Replacement', href: '/roof-replacement' },
    { label: 'Storm Damage', href: '/storm-damage' },
    { label: 'Roof Inspection', href: '/roof-inspection' },
  ],
}

export const roofInspection: ServiceDetailContent = {
  slug: 'roof-inspection',
  title: 'Roof Inspection',
  metaDescription: 'Professional roof inspection — structured assessment of condition, flashing, and drainage.',
  intro:
    'An inspection provides a structured look at your roof so you can make informed decisions about maintenance, repair, or replacement.',
  needTitle: 'Why inspect',
  needBody: [
    'Before buying or selling a home, after severe weather, when interior stains appear, or as part of routine property care, an inspection documents condition and prioritizes concerns.',
    'Findings are explanatory, not a sales pitch. You receive clarity on what was observed and what options exist.',
  ],
  assessmentTitle: 'Typical inspection focus areas',
  assessmentItems: [
    'Roof surface materials and visible wear',
    'Flashing at walls, chimneys, skylights, and edges',
    'Penetrations and sealant condition',
    'Drainage, gutters, and downspout discharge (where relevant)',
    'Accessible attic or underside conditions when available',
  ],
  processNote:
    'Scope can vary by property access and request. We explain limitations when parts of the system cannot be viewed safely.',
  related: [
    { label: 'Roof Repair', href: '/roof-repair' },
    { label: 'Roof Replacement', href: '/roof-replacement' },
    { label: 'Our Process', href: '/our-process' },
  ],
}

export const residentialRoofing: ServiceDetailContent = {
  slug: 'residential-roofing',
  title: 'Residential Roofing',
  metaDescription: 'Residential roofing for homes and multi-family properties — Oceanic Roofing.',
  intro:
    'Residential projects range from single-family homes to multi-family buildings. Approaches differ by structure, access, and material choice.',
  needTitle: 'Homeowner priorities',
  needBody: [
    'Protection from the elements, appearance, budget, and how long you plan to stay in the home all influence material and scope decisions.',
    'We discuss options in practical terms so you can weigh tradeoffs without pressure.',
  ],
  assessmentTitle: 'What we typically discuss',
  assessmentItems: [
    'Current roof condition and remaining life indicators',
    'Material categories suitable for the structure',
    'Ventilation and attic moisture considerations',
    'Site access, landscaping protection, and cleanup',
  ],
  processNote:
    'Published availability of residential services requires owner confirmation.',
  related: [
    { label: 'Roof Replacement', href: '/roof-replacement' },
    { label: 'Roof Types', href: '/roof-types' },
    { label: 'Commercial Roofing', href: '/commercial-roofing' },
  ],
  disclaimer: 'Service category pending owner confirmation.',
}

export const commercialRoofing: ServiceDetailContent = {
  slug: 'commercial-roofing',
  title: 'Commercial Roofing',
  metaDescription: 'Commercial roofing for business properties — subject to confirmed offerings.',
  intro:
    'Commercial and low-slope systems involve different materials, access requirements, and coordination than typical steep-slope residential work.',
  needTitle: 'Commercial considerations',
  needBody: [
    'Business continuity, drainage design, membrane systems, and warranty documentation are common topics on commercial projects.',
    'This page is a template. Specific commercial capabilities will be listed only after the owner confirms them.',
  ],
  assessmentTitle: 'Discussion topics may include',
  assessmentItems: [
    'System type and condition',
    'Drainage and ponding concerns',
    'Access and safety planning',
    'Phasing to limit disruption',
  ],
  processNote: 'Commercial service availability is unpublished until owner approval.',
  related: [
    { label: 'Roof Inspection', href: '/roof-inspection' },
    { label: 'Residential Roofing', href: '/residential-roofing' },
    { label: 'Contact', href: '/contact' },
  ],
  disclaimer: 'Service category pending owner confirmation.',
}

export const guttersService: ServiceDetailContent = {
  slug: 'gutters',
  title: 'Gutters',
  metaDescription: 'Gutter services — optional exterior offering pending owner confirmation.',
  intro:
    'Gutters and downspouts manage water at the roof edge. Proper function protects siding, foundations, and landscaping.',
  needTitle: 'Why gutters matter',
  needBody: [
    'Clogged, disconnected, or undersized gutters can contribute to water problems at the building perimeter.',
    'This service is listed as optional and remains unpublished as an active offering until the owner confirms it.',
  ],
  assessmentTitle: 'Possible discussion points',
  assessmentItems: [
    'Existing gutter condition and attachment',
    'Downspout routing and discharge location',
    'Capacity relative to roof area and rainfall patterns',
  ],
  processNote: 'Optional service — confirm with the company before assuming availability.',
  related: [
    { label: 'Roof Repair', href: '/roof-repair' },
    { label: 'Roof Inspection', href: '/roof-inspection' },
    { label: 'Contact', href: '/contact' },
  ],
  disclaimer: 'Optional service pending owner confirmation.',
}

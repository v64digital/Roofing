import { Icon } from '../components/ui/Icon'
import { Link } from '../utils/router'
import { usePageMeta } from '../utils/router'

const services = [
  {
    href: '/roof-replacement',
    icon: 'building' as const,
    title: 'Roof Replacement',
    text: 'When a full system replacement is the practical path based on condition, age, and scope.',
  },
  {
    href: '/roof-repair',
    icon: 'wrench' as const,
    title: 'Roof Repair',
    text: 'Targeted repairs for leaks, damaged sections, flashing issues, and weather-related problems.',
  },
  {
    href: '/roof-inspection',
    icon: 'search' as const,
    title: 'Roof Inspection',
    text: 'Structured assessment of surface, flashing, penetrations, drainage, and accessible underside conditions.',
  },
  {
    href: '/storm-damage',
    icon: 'cloud' as const,
    title: 'Storm Damage Assessment',
    text: 'Guidance after severe weather. Documentation support without insurance outcome promises.',
  },
  {
    href: '/residential-roofing',
    icon: 'home' as const,
    title: 'Residential Roofing',
    text: 'Homes and multi-family properties — subject to confirmed service offerings.',
  },
  {
    href: '/commercial-roofing',
    icon: 'building' as const,
    title: 'Commercial Roofing',
    text: 'Business and commercial properties — published when owner confirms availability.',
  },
  {
    href: '/roof-types',
    icon: 'layers' as const,
    title: 'Roof Types & Materials',
    text: 'Educational guide to common material categories. Not a guarantee of all installations.',
  },
  {
    href: '/gutters',
    icon: 'droplets' as const,
    title: 'Gutters',
    text: 'Optional exterior service — published only if the owner confirms this offering.',
  },
]

export function ServicesPage() {
  usePageMeta(
    'Roofing Services',
    'Explore roofing services from Oceanic Roofing — replacement, repair, inspection, storm guidance, and material education.'
  )

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Roofing Services</span>
          </nav>
          <h1>Roofing services</h1>
          <p style={{ maxWidth: '40rem', fontSize: 'var(--text-lg)' }}>
            An overview of proposed service categories. Final public listings require owner
            confirmation of what Oceanic Roofing currently provides.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {services.map((s) => (
              <Link key={s.href} to={s.href} className="service-card glass card-lift rainbow-edge">
                <div className="icon-wrap">
                  <Icon name={s.icon} size={22} decorative />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="card-link">
                  View details <Icon name="arrow-right" size={16} decorative />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="cta-band glass">
            <h2>Not sure where to start?</h2>
            <p>Describe what you are seeing and we can help point you toward the right conversation.</p>
            <Link to="/request-estimate" className="btn btn-primary">
              Request an Estimate
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

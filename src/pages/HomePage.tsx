import { Icon } from '../components/ui/Icon'
import { SiteImage } from '../components/ui/SiteImage'
import { Link } from '../utils/router'
import { usePageMeta } from '../utils/router'
import { faqs } from '../config/faqs'
import { Accordion } from '../components/ui/Accordion'

const trustItems = [
  {
    icon: 'message' as const,
    title: 'Clear communication',
    text: 'Plain-language explanations of what we observe and the options available.',
  },
  {
    icon: 'clipboard' as const,
    title: 'Thoughtful planning',
    text: 'Scope, materials, and sequencing discussed before work begins.',
  },
  {
    icon: 'layers' as const,
    title: 'Material clarity',
    text: 'We explain product categories so you can weigh appearance, performance, and budget.',
  },
  {
    icon: 'shield' as const,
    title: 'Property respect',
    text: 'Careful staging, cleanup habits, and attention to the spaces around your home.',
  },
]

const serviceCards = [
  {
    href: '/roof-replacement',
    icon: 'building' as const,
    title: 'Roof Replacement',
    text: 'Full system replacement when repair is no longer the practical path.',
  },
  {
    href: '/roof-repair',
    icon: 'wrench' as const,
    title: 'Roof Repair',
    text: 'Targeted work for leaks, damaged sections, and weather-related issues.',
  },
  {
    href: '/roof-inspection',
    icon: 'search' as const,
    title: 'Roof Inspection',
    text: 'A structured look at condition, flashing, drainage, and visible concerns.',
  },
  {
    href: '/storm-damage',
    icon: 'cloud' as const,
    title: 'Storm Damage',
    text: 'Guidance after severe weather — assessment focused, no coverage promises.',
  },
]

const processSteps = [
  { title: 'Inquiry', text: 'Share what you are seeing and how we can reach you.' },
  { title: 'Discussion', text: 'We talk through concerns and whether a site visit makes sense.' },
  { title: 'Estimate', text: 'A written scope for the work you request, based on what we observe.' },
  { title: 'Planning', text: 'Materials, sequencing, and site expectations confirmed together.' },
  { title: 'Work & review', text: 'Installation or repair, then a walkthrough of completed items.' },
]

const materials = [
  { title: 'Asphalt shingles', text: 'Common residential choice with a wide range of styles.' },
  { title: 'Metal', text: 'Panels or shingles valued for durability in many climates.' },
  { title: 'Tile', text: 'Distinctive look; structural capacity matters.' },
  { title: 'Flat / low-slope', text: 'Membrane and built-up systems for lower pitches.' },
]

export function HomePage() {
  usePageMeta(
    'Home',
    'Oceanic Roofing — premium coastal craftsmanship. Request an estimate, explore roofing services, and learn about the process.'
  )

  const faqPreview = faqs.slice(0, 4).map((f) => ({
    id: f.id,
    title: f.question,
    content: <p>{f.answer}</p>,
  }))

  return (
    <>
      
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="container hero-content">
          <div>
            <div className="hero-badge">
              <span className="badge">Oceanic Roofing</span>
            </div>
            <h1>A stronger roof. A more confident home.</h1>
            <p className="hero-lead">
              Thoughtful roofing guidance for homeowners who want clarity — from first conversation
              through finished work. We explain options in plain language and plan with care.
            </p>
            <div className="hero-actions">
              <Link to="/request-estimate" className="btn btn-primary btn-lg">
                Request an Estimate
                <Icon name="arrow-right" size={18} decorative />
              </Link>
              <Link to="/roofing-services" className="btn btn-secondary btn-lg">
                Explore Services
              </Link>
            </div>
            <p style={{ marginTop: '1.25rem', fontSize: 'var(--text-sm)' }}>
              <Link to="/storm-damage" style={{ color: 'var(--rainbow-orange)' }}>
                Roof leak or storm damage?
              </Link>{' '}
              <span className="text-muted">See practical next steps.</span>
            </p>
          </div>
          <div className="hero-visual">
            <SiteImage id="hero-main" aspect="4/3" />
            <div className="hero-spectrum" aria-hidden="true" />
          </div>
        </div>
      </section>

      
      <section className="section-sm">
        <div className="container">
          <div className="trust-strip">
            {trustItems.map((item) => (
              <div key={item.title} className="trust-item glass">
                <Icon name={item.icon} size={24} decorative />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="section">
        <div className="container">
          <div className="text-center mb-8">
            <h2>Roofing services</h2>
            <p className="text-muted" style={{ maxWidth: '36rem', marginInline: 'auto' }}>
              Proposed service categories pending owner confirmation of what Oceanic Roofing
              currently offers. Detail pages are ready for verified content.
            </p>
          </div>
          <div className="grid-4">
            {serviceCards.map((card) => (
              <Link
                key={card.href}
                to={card.href}
                className="service-card glass card-lift rainbow-edge"
              >
                <div className="icon-wrap">
                  <Icon name={card.icon} size={22} decorative />
                </div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <span className="card-link">
                  Learn more <Icon name="arrow-right" size={16} decorative />
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: 'var(--space-8)' }}>
            <Link to="/roofing-services" className="btn btn-secondary">
              All services overview
            </Link>
          </div>
        </div>
      </section>

      
      <section className="section" style={{ background: 'rgba(10, 29, 54, 0.4)' }}>
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <h2>Why a calm, clear process matters</h2>
            <p>
              Roofing decisions involve your home, budget, and timeline. We focus on honest
              assessment, readable estimates, and steady communication — not pressure or vague
              promises.
            </p>
            <p>
              Credentials, warranties, and specific service areas will appear here once the owner
              supplies verified details. Until then, this section stays factual and open.
            </p>
            <Link to="/about" className="btn btn-secondary">
              About Oceanic Roofing
            </Link>
          </div>
          <SiteImage id="approach" aspect="4/3" />
        </div>
      </section>

      
      <section className="section">
        <div className="container">
          <div className="text-center mb-8">
            <h2>Featured projects</h2>
            <p className="text-muted">Real project galleries appear after owner-approved records and images are supplied.</p>
          </div>
          <div className="empty-state glass">
            <Icon name="images" size={40} decorative />
            <h3>Project gallery coming soon</h3>
            <p className="text-muted mb-6">
              We do not display stock photos or invented case studies. When approved project details
              are ready, they will live here.
            </p>
            <Link to="/request-estimate" className="btn btn-primary">
              Request an Estimate
            </Link>
          </div>
        </div>
      </section>

      
      <section className="section">
        <div className="container">
          <div className="text-center mb-8">
            <h2>How it works</h2>
            <p className="text-muted">
              A proposed sequence for discussion — actual operations will be confirmed by the owner.
            </p>
          </div>
          <div className="process-steps">
            {processSteps.map((step) => (
              <div key={step.title} className="process-step glass">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: 'var(--space-8)' }}>
            <Link to="/our-process" className="btn btn-secondary">
              Full process overview
            </Link>
          </div>
        </div>
      </section>

      
      <section className="section-sm">
        <div className="container">
          <div className="text-center mb-8">
            <h2>Roofing materials — education</h2>
            <p className="text-muted">
              Categories for learning only. Availability and suitability depend on structure, climate,
              codes, and confirmed company offerings.
            </p>
          </div>
          <div className="grid-4">
            {materials.map((m) => (
              <div key={m.title} className="material-card glass">
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: 'var(--space-6)' }}>
            <Link to="/roof-types" className="btn btn-ghost">
              Roof types guide
            </Link>
          </div>
        </div>
      </section>

      
      <section className="section">
        <div className="container">
          <div className="storm-panel glass-elevated rainbow-edge">
            <div>
              <span className="badge" style={{ marginBottom: '1rem' }}>
                <Icon name="cloud" size={14} decorative /> Safety first
              </span>
              <h2>Roof leak or storm damage?</h2>
              <p>
                Prioritize personal safety. Avoid climbing on wet or damaged roofs. Contain water if
                you can do so safely, document from the ground, and contact a professional when
                conditions allow.
              </p>
              <p className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                We do not promise emergency dispatch times or insurance claim outcomes.
              </p>
              <div className="hero-actions" style={{ marginTop: '1.5rem' }}>
                <Link to="/storm-damage" className="btn btn-urgent">
                  Storm & leak guidance
                </Link>
                <Link to="/contact" className="btn btn-secondary">
                  Contact
                </Link>
              </div>
            </div>
            <SiteImage id="storm" aspect="4/3" />
          </div>
        </div>
      </section>

      
      <section className="section-sm">
        <div className="container text-center">
          <h2>Service areas</h2>
          <p className="text-muted mb-6">
            Verified locations will appear here once the owner confirms coverage. We do not invent
            cities, counties, or service maps.
          </p>
          <Link to="/service-areas" className="btn btn-secondary">
            Service area information
          </Link>
        </div>
      </section>

      
      <section className="section">
        <div className="container" style={{ maxWidth: '48rem' }}>
          <div className="text-center mb-8">
            <h2>Common questions</h2>
            <p className="text-muted">Cautious answers — policies and codes vary by location.</p>
          </div>
          <Accordion items={faqPreview} />
          <div className="text-center" style={{ marginTop: 'var(--space-6)' }}>
            <Link to="/faqs" className="btn btn-ghost">
              View all FAQs
            </Link>
          </div>
        </div>
      </section>

      
      <section className="section">
        <div className="container">
          <div className="cta-band glass-elevated rainbow-edge iridescent">
            <h2>Let&apos;s talk about your roof.</h2>
            <p>
              Share what you are seeing, request an estimate, or ask a question. We respond with
              clear next steps — no invented urgency or unsupported guarantees.
            </p>
            <div className="hero-actions" style={{ justifyContent: 'center' }}>
              <Link to="/request-estimate" className="btn btn-primary btn-lg">
                Request an Estimate
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-lg">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

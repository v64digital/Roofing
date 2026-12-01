import { Link } from '../utils/router'
import { usePageMeta } from '../utils/router'
import { SiteImage } from '../components/ui/SiteImage'

export function AboutPage() {
  usePageMeta(
    'About',
    'Learn about Oceanic Roofing — our approach to clear communication, careful planning, and honest roofing guidance.'
  )

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>About</span>
          </nav>
          <h1>About Oceanic Roofing</h1>
          <p style={{ maxWidth: '40rem', fontSize: 'var(--text-lg)' }}>
            Premium coastal craftsmanship with a calm, modern approach. We focus on clarity,
            careful planning, and respect for your property.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <h2>Our approach</h2>
            <p>
              Roofing work affects comfort, protection, and long-term cost of ownership. We believe
              homeowners deserve plain-language explanations of what we observe, the options
              available, and what a proposed scope includes — and does not include.
            </p>
            <p>
              This page will expand with verified company history, credentials, and team information
              once the owner supplies approved facts. Until then, we avoid invented years in
              business, staff counts, licenses, or awards.
            </p>
          </div>
          <SiteImage id="about-team" aspect="4/3" />
        </div>
      </section>

      <section className="section" style={{ background: 'rgba(10, 29, 54, 0.35)' }}>
        <div className="container">
          <h2 className="text-center mb-8">Values we work by</h2>
          <div className="grid-3">
            {[
              {
                title: 'Honesty over hype',
                text: 'No fake metrics, manufactured urgency, or claims we cannot support with verified information.',
              },
              {
                title: 'Readable process',
                text: 'Estimates and scopes written so you can understand materials, labor, and sequencing.',
              },
              {
                title: 'Safety first',
                text: 'We never encourage homeowners to climb damaged roofs. Assessment and work are professional tasks.',
              },
            ].map((v) => (
              <div key={v.title} className="glass card" style={{ padding: 'var(--space-6)' }}>
                <h3 style={{ fontSize: 'var(--text-lg)' }}>{v.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)', margin: 0 }}>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container text-center">
          <h2>Ready to talk?</h2>
          <p className="text-muted mb-6">Request an estimate or reach out with questions about your roof.</p>
          <div className="hero-actions" style={{ justifyContent: 'center' }}>
            <Link to="/request-estimate" className="btn btn-primary">
              Request Estimate
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

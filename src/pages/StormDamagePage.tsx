import { Link } from '../utils/router'
import { usePageMeta } from '../utils/router'
import { Icon } from '../components/ui/Icon'
import { SiteImage } from '../components/ui/SiteImage'

export function StormDamagePage() {
  usePageMeta(
    'Storm Damage & Leaks',
    'Practical guidance after roof leaks or storm damage. Safety first — no emergency dispatch or insurance promises.'
  )

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <Link to="/roofing-services">Services</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Storm Damage</span>
          </nav>
          <h1>Storm damage & active leaks</h1>
          <p style={{ maxWidth: '40rem', fontSize: 'var(--text-lg)' }}>
            Prioritize safety. This page offers practical guidance — not emergency dispatch
            guarantees or insurance claim outcomes.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div>
            <h2>If you have an active leak</h2>
            <ul>
              <li>Stay off the roof if it is wet, damaged, or unfamiliar territory.</li>
              <li>Move belongings away from the affected area when safe.</li>
              <li>Contain water with buckets or towels if you can do so safely.</li>
              <li>Photograph stains and exterior conditions from the ground.</li>
              <li>Contact a roofing professional when conditions allow assessment.</li>
            </ul>
            <p className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>
              Temporary patches are not long-term solutions. Address the source when it is safe to
              do so.
            </p>
          </div>
          <SiteImage id="storm-leak" aspect="4/3" />
        </div>
      </section>

      <section className="section" style={{ background: 'rgba(10, 29, 54, 0.35)' }}>
        <div className="container">
          <h2>After severe weather</h2>
          <div className="grid-3" style={{ marginTop: 'var(--space-6)' }}>
            {[
              {
                icon: 'shield' as const,
                title: 'Safety first',
                text: 'Avoid damaged overhangs, downed lines, and unstable debris. Do not climb a compromised roof.',
              },
              {
                icon: 'images' as const,
                title: 'Document from safety',
                text: 'Photos and notes from the ground help you keep personal records. Never risk injury for documentation.',
              },
              {
                icon: 'help' as const,
                title: 'Insurance is separate',
                text: 'Coverage depends on your policy and insurer. Contractors document conditions; they do not approve claims.',
              },
            ].map((card) => (
              <div key={card.title} className="glass card" style={{ padding: 'var(--space-6)' }}>
                <Icon name={card.icon} size={24} decorative style={{ color: 'var(--light-blue)', marginBottom: '0.75rem' }} />
                <h3 style={{ fontSize: 'var(--text-lg)' }}>{card.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)', margin: 0 }}>{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band glass-elevated rainbow-edge">
            <h2>Need an assessment conversation?</h2>
            <p>
              Share what you observed and when. We can discuss next steps without promising
              response times or claim results.
            </p>
            <div className="hero-actions" style={{ justifyContent: 'center' }}>
              <Link to="/request-estimate" className="btn btn-primary">
                Request Estimate
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

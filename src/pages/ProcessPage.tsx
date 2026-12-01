import { Link } from '../utils/router'
import { usePageMeta } from '../utils/router'

const steps = [
  {
    title: '1. Inquiry',
    text: 'You share what you are noticing — a leak, aging materials, storm concerns, or a planned improvement — and how we should reach you.',
  },
  {
    title: '2. Discussion & inspection',
    text: 'We talk through the situation. When a site visit is appropriate, we assess accessible conditions and explain what we observe in plain language.',
  },
  {
    title: '3. Estimate',
    text: 'You receive a written scope for the work you request. It should clarify inclusions, exclusions, and material categories at a practical level.',
  },
  {
    title: '4. Planning',
    text: 'Once you decide to proceed, we confirm sequencing, site expectations, and any material lead times so everyone knows what to expect.',
  },
  {
    title: '5. Work & final review',
    text: 'Work is performed according to the agreed scope. A walkthrough covers completed items and any follow-up notes.',
  },
]

export function ProcessPage() {
  usePageMeta(
    'Our Process',
    'How Oceanic Roofing approaches inquiry, inspection, estimate, planning, and completed work.'
  )

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Our Process</span>
          </nav>
          <h1>Our process</h1>
          <p style={{ maxWidth: '40rem', fontSize: 'var(--text-lg)' }}>
            A proposed sequence for discussion with homeowners. Actual operations, scheduling
            practices, and warranties will be confirmed by the owner before public claims are made.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '48rem' }}>
          {steps.map((s) => (
            <div
              key={s.title}
              className="glass"
              style={{ padding: 'var(--space-6)', marginBottom: 'var(--space-4)', borderRadius: 'var(--radius-lg)' }}
            >
              <h2 style={{ fontSize: 'var(--text-xl)' }}>{s.title}</h2>
              <p style={{ margin: 0 }}>{s.text}</p>
            </div>
          ))}
          <p className="text-muted" style={{ marginTop: 'var(--space-6)', fontSize: 'var(--text-sm)' }}>
            Timelines depend on scope, weather, material availability, and permitting where
            required. We discuss realistic expectations rather than fixed turnaround promises.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container text-center">
          <Link to="/request-estimate" className="btn btn-primary btn-lg">
            Start with an estimate request
          </Link>
        </div>
      </section>
    </>
  )
}

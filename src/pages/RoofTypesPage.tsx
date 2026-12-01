import { Link } from '../utils/router'
import { usePageMeta } from '../utils/router'

const types = [
  {
    title: 'Asphalt shingles',
    text: 'The most common residential roofing material in many U.S. markets. Available in a range of styles and price points. Performance depends on product quality, installation, ventilation, and climate.',
  },
  {
    title: 'Metal roofing',
    text: 'Panels or shingle-style metal systems. Often chosen for durability and appearance. Structural capacity, fastening method, and underlayment details matter.',
  },
  {
    title: 'Tile',
    text: 'Clay or concrete tile offers a distinctive look. Weight is a critical structural consideration. Not every home is a candidate without evaluation.',
  },
  {
    title: 'Slate',
    text: 'Natural slate is long-lasting and heavy. Requires appropriate structure and specialized installation knowledge.',
  },
  {
    title: 'Flat / low-slope systems',
    text: 'Membranes, modified bitumen, and built-up systems serve lower pitches where water drains more slowly. Drainage design is essential.',
  },
  {
    title: 'Wood shakes & shingles',
    text: 'Traditional appearance in some regions. Fire codes, maintenance, and local restrictions vary widely.',
  },
]

export function RoofTypesPage() {
  usePageMeta(
    'Roof Types & Materials',
    'Educational guide to common roofing materials. Availability and suitability depend on structure, climate, and confirmed offerings.'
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
            <span>Roof Types</span>
          </nav>
          <h1>Roof types & materials</h1>
          <p style={{ maxWidth: '40rem', fontSize: 'var(--text-lg)' }}>
            Educational overview only. This guide does not imply that Oceanic Roofing installs every
            category. Suitability depends on your structure, climate, codes, and budget.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {types.map((t) => (
              <div key={t.title} className="glass card" style={{ padding: 'var(--space-6)' }}>
                <h2 style={{ fontSize: 'var(--text-xl)' }}>{t.title}</h2>
                <p style={{ fontSize: 'var(--text-sm)', margin: 0 }}>{t.text}</p>
              </div>
            ))}
          </div>
          <p className="text-muted" style={{ marginTop: 'var(--space-8)', maxWidth: '40rem' }}>
            Technical performance claims (lifespan, energy savings, wind ratings) vary by product
            and installation. Rely on manufacturer literature and professional assessment for
            project-specific decisions.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container text-center">
          <Link to="/request-estimate" className="btn btn-primary">
            Discuss your project
          </Link>
        </div>
      </section>
    </>
  )
}

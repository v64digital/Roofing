import { Link, useParams } from '../utils/router'
import { usePageMeta } from '../utils/router'
import { Icon } from '../components/ui/Icon'
import { siteConfig } from '../config/site'

export function ServiceAreasPage() {
  usePageMeta(
    'Service Areas',
    'Oceanic Roofing service areas — verified locations only. Contact us to confirm coverage for your property.'
  )

  const areas = siteConfig.serviceAreas

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Service Areas</span>
          </nav>
          <h1>Service areas</h1>
          <p style={{ maxWidth: '40rem', fontSize: 'var(--text-lg)' }}>
            We only list locations the owner has verified. No guessed cities, maps, or statewide
            claims.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {areas.length === 0 ? (
            <div className="empty-state glass">
              <Icon name="map-pin" size={48} decorative />
              <h2>Coverage details coming soon</h2>
              <p className="text-muted mb-6">
                Service areas have not been published yet. Contact Oceanic Roofing to confirm whether
                your property is within current coverage.
              </p>
              <Link to="/contact" className="btn btn-primary">
                Contact us
              </Link>
            </div>
          ) : (
            <div className="grid-3">
              {areas.map((a) => (
                <Link key={a.slug} to={`/service-areas/${a.slug}`} className="service-card glass card-lift">
                  <Icon name="map-pin" size={22} decorative style={{ color: 'var(--light-blue)', marginBottom: '0.75rem' }} />
                  <h3>{a.name}</h3>
                  {a.summary && <p>{a.summary}</p>}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export function ServiceAreaDetailPage() {
  const { slug } = useParams()
  const area = siteConfig.serviceAreas.find((a) => a.slug === slug)

  usePageMeta(area?.name ?? 'Service Area', area?.summary ?? 'Service area detail')

  if (!area) {
    return (
      <section className="section">
        <div className="container text-center">
          <h1>Area not found</h1>
          <p className="text-muted mb-6">This location is not in the published list.</p>
          <Link to="/service-areas" className="btn btn-secondary">
            Back to service areas
          </Link>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <Link to="/service-areas">Service Areas</Link>
            <span className="breadcrumb-sep">/</span>
            <span>{area.name}</span>
          </nav>
          <h1>{area.name}</h1>
          {area.summary && <p style={{ fontSize: 'var(--text-lg)' }}>{area.summary}</p>}
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Link to="/request-estimate" className="btn btn-primary">
            Request an Estimate
          </Link>
        </div>
      </section>
    </>
  )
}

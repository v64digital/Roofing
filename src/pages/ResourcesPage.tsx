import { useMemo, useState } from 'react'
import { Link, useParams } from '../utils/router'
import { usePageMeta } from '../utils/router'
import { resources, resourceCategories } from '../config/resources'
import { Icon } from '../components/ui/Icon'

export function ResourcesPage() {
  usePageMeta(
    'Roofing Resources',
    'Educational articles on maintenance, storm readiness, materials, and homeowner planning.'
  )

  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return resources.filter((r) => {
      const catOk = category === 'All' || r.category === category
      const q = query.trim().toLowerCase()
      const qOk =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.summary.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      return catOk && qOk
    })
  }, [category, query])

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Resources</span>
          </nav>
          <h1>Roofing resources</h1>
          <p style={{ maxWidth: '40rem', fontSize: 'var(--text-lg)' }}>
            Practical education for homeowners. Not a substitute for professional assessment or
            legal/insurance advice.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ marginBottom: 'var(--space-6)', maxWidth: '24rem' }}>
            <label htmlFor="resource-search" className="form-label">
              Search articles
            </label>
            <div style={{ position: 'relative' }}>
              <input
                id="resource-search"
                type="search"
                className="form-input"
                placeholder="Search…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoComplete="off"
              />
            </div>
          </div>

          <div className="chip-row" role="group" aria-label="Filter by category">
            {resourceCategories.map((c) => (
              <button
                key={c}
                type="button"
                className={`chip ${category === c ? 'is-active' : ''}`}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
              >
                {c}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state glass">
              <Icon name="search" size={40} decorative />
              <h2>No articles match</h2>
              <p className="text-muted">Try a different search or category.</p>
            </div>
          ) : (
            <div className="grid-3">
              {filtered.map((r) => (
                <Link key={r.slug} to={`/roofing-resources/${r.slug}`} className="resource-card glass card-lift">
                  <span className="badge">{r.category}</span>
                  <h3>{r.title}</h3>
                  <p>{r.summary}</p>
                  <span className="resource-meta">{r.readingMinutes} min read</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export function ResourceDetailPage() {
  const { slug } = useParams()
  const article = resources.find((r) => r.slug === slug)

  usePageMeta(article?.title ?? 'Article', article?.summary)

  if (!article) {
    return (
      <section className="section">
        <div className="container text-center">
          <h1>Article not found</h1>
          <Link to="/roofing-resources" className="btn btn-secondary">
            Back to resources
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
            <Link to="/roofing-resources">Resources</Link>
            <span className="breadcrumb-sep">/</span>
            <span>{article.title}</span>
          </nav>
          <span className="badge" style={{ marginBottom: '1rem' }}>
            {article.category}
          </span>
          <h1>{article.title}</h1>
          <p className="text-muted">{article.readingMinutes} min read</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          {article.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <p className="text-muted" style={{ fontSize: 'var(--text-sm)', marginTop: 'var(--space-8)' }}>
            Educational content only. Codes, products, and best practices vary. Consult qualified
            professionals for property-specific advice.
          </p>
        </div>
      </section>
    </>
  )
}

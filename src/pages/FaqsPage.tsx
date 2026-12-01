import { useMemo, useState } from 'react'
import { Link } from '../utils/router'
import { usePageMeta } from '../utils/router'
import { faqs, faqCategories } from '../config/faqs'
import { Accordion } from '../components/ui/Accordion'

export function FaqsPage() {
  usePageMeta(
    'FAQs',
    'Frequently asked questions about roof repair, replacement, inspections, materials, and process.'
  )

  const [category, setCategory] = useState('All')

  const items = useMemo(() => {
    const list = category === 'All' ? faqs : faqs.filter((f) => f.category === category)
    return list.map((f) => ({
      id: f.id,
      title: f.question,
      content: <p>{f.answer}</p>,
    }))
  }, [category])

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>FAQs</span>
          </nav>
          <h1>Frequently asked questions</h1>
          <p style={{ maxWidth: '40rem', fontSize: 'var(--text-lg)' }}>
            Cautious, educational answers. Policies, codes, and insurance rules vary by location and
            situation.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '48rem' }}>
          <div className="chip-row" role="group" aria-label="Filter FAQs">
            {faqCategories.map((c) => (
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
          <Accordion items={items} />
        </div>
      </section>

      <section className="section-sm">
        <div className="container text-center">
          <p className="text-muted mb-4">Still have a question about your roof?</p>
          <Link to="/contact" className="btn btn-secondary">
            Contact us
          </Link>
        </div>
      </section>
    </>
  )
}

import { Link } from '../utils/router'
import { usePageMeta } from '../utils/router'
import {
  getEmailHref,
  getPhoneHref,
  getWhatsAppUrl,
  hasPublicContact,
  siteConfig,
} from '../config/site'
import { Icon } from '../components/ui/Icon'

export function ContactPage() {
  usePageMeta(
    'Contact',
    'Contact Oceanic Roofing — phone, email, and WhatsApp appear when verified details are configured.'
  )

  const phoneHref = getPhoneHref()
  const emailHref = getEmailHref()
  const waUrl = getWhatsAppUrl('Hi, I would like to discuss my roof.')

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Contact</span>
          </nav>
          <h1>Contact</h1>
          <p style={{ maxWidth: '40rem', fontSize: 'var(--text-lg)' }}>
            Reach out with questions about your roof or to request an estimate. Public contact
            channels appear only after the owner supplies verified details.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div>
            <h2>Get in touch</h2>
            {hasPublicContact() ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {phoneHref && siteConfig.contact.phoneDisplay && (
                  <a href={phoneHref} className="btn btn-secondary" style={{ justifyContent: 'flex-start' }}>
                    <Icon name="phone" size={18} decorative />
                    {siteConfig.contact.phoneDisplay}
                  </a>
                )}
                {emailHref && siteConfig.contact.email && (
                  <a href={emailHref} className="btn btn-secondary" style={{ justifyContent: 'flex-start' }}>
                    <Icon name="mail" size={18} decorative />
                    {siteConfig.contact.email}
                  </a>
                )}
                {waUrl && (
                  <a
                    href={waUrl}
                    className="btn btn-secondary"
                    style={{ justifyContent: 'flex-start' }}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="message" size={18} decorative />
                    WhatsApp
                  </a>
                )}
              </div>
            ) : (
              <div className="glass" style={{ padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)' }}>
                <p style={{ margin: 0 }}>
                  Phone, email, and WhatsApp have not been published yet. Use the{' '}
                  <Link to="/request-estimate">estimate request form</Link> to share your details —
                  the form is a frontend preview until a delivery destination is configured.
                </p>
              </div>
            )}

            {siteConfig.contact.streetAddress && (
              <div style={{ marginTop: 'var(--space-8)' }}>
                <h3>Address</h3>
                <p>
                  {siteConfig.contact.streetAddress}
                  <br />
                  {[siteConfig.contact.city, siteConfig.contact.state, siteConfig.contact.postalCode]
                    .filter(Boolean)
                    .join(', ')}
                </p>
              </div>
            )}
          </div>

          <div className="glass" style={{ padding: 'var(--space-6)', borderRadius: 'var(--radius-xl)' }}>
            <h2 style={{ fontSize: 'var(--text-xl)' }}>Prefer a structured request?</h2>
            <p>
              The estimate form collects project details so conversations start with useful context.
            </p>
            <Link to="/request-estimate" className="btn btn-primary">
              Request an Estimate
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

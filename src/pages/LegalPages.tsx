import type { ReactNode } from 'react'
import { Link } from '../utils/router'
import { usePageMeta } from '../utils/router'

export function PrivacyPage() {
  usePageMeta('Privacy', 'Privacy policy draft for Oceanic Roofing — requires owner and legal review.')

  return (
    <LegalShell title="Privacy">
      <p>
        <strong>Draft template — requires owner and legal review before public reliance.</strong>
      </p>
      <p>
        This website is a frontend presentation for Oceanic Roofing. In the current configuration,
        estimate and contact forms do not transmit personal data to a server. Form summaries are
        generated locally in your browser only.
      </p>
      <h2>Information we do not collect by default</h2>
      <p>
        No analytics, advertising, or tracking scripts are included in this build by default. No
        personal data is written to localStorage or sessionStorage for form submissions.
      </p>
      <h2>When contact channels are configured</h2>
      <p>
        If you choose to contact the company via phone, email, or WhatsApp using published links,
        that communication occurs through those third-party services under their respective terms
        and privacy practices.
      </p>
      <h2>Changes</h2>
      <p>
        This draft will be updated when a real data destination, analytics, or additional processing
        is introduced. The owner should obtain legal review before treating this as a final policy.
      </p>
    </LegalShell>
  )
}

export function TermsPage() {
  usePageMeta('Terms', 'Terms of use draft for Oceanic Roofing — requires owner and legal review.')

  return (
    <LegalShell title="Terms of use">
      <p>
        <strong>Draft template — requires owner and legal review before public reliance.</strong>
      </p>
      <p>
        Content on this website is provided for general information about Oceanic Roofing and
        roofing education. It is not professional engineering, legal, or insurance advice.
      </p>
      <h2>No guarantees from website content</h2>
      <p>
        Service descriptions, process outlines, and educational articles do not create a contract
        or guarantee specific outcomes, timelines, prices, or insurance results.
      </p>
      <h2>Accuracy</h2>
      <p>
        Business facts (contact details, service areas, credentials, warranties) are published only
        when verified by the owner. Until then, related fields may be blank or marked as pending.
      </p>
      <h2>External links</h2>
      <p>
        Links to third-party sites are provided for convenience. Oceanic Roofing is not responsible
        for external content or practices.
      </p>
    </LegalShell>
  )
}

export function AccessibilityPage() {
  usePageMeta(
    'Accessibility',
    'Accessibility statement for Oceanic Roofing — commitment to usable, inclusive design.'
  )

  return (
    <LegalShell title="Accessibility">
      <p>
        Oceanic Roofing aims to make this website usable for as many people as possible. We follow
        WCAG 2.2 AA practices where feasible: semantic structure, keyboard access, visible focus,
        form labels, and reduced-motion support.
      </p>
      <h2>Known limitations</h2>
      <p>
        This is a development build. Some content (projects, service areas, contact details) remains
        intentionally empty until verified data is supplied. Photography is local and decorative;
        no contact or project claims are made from it.
      </p>
      <h2>Feedback</h2>
      <p>
        If you encounter a barrier, contact the company through any published channel and describe
        the page and issue. This statement is not a formal certification of compliance.
      </p>
    </LegalShell>
  )
}

function LegalShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>{title}</span>
          </nav>
          <h1>{title}</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">{children}</div>
      </section>
    </>
  )
}

export function NotFoundPage() {
  usePageMeta('Page not found', 'The page you requested could not be found.')

  return (
    <section className="not-found">
      <div className="container">
        <h1>404</h1>
        <p className="text-muted mb-6">That page is not available.</p>
        <div className="hero-actions" style={{ justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary">
            Home
          </Link>
          <Link to="/contact" className="btn btn-secondary">
            Contact
          </Link>
        </div>
      </div>
    </section>
  )
}

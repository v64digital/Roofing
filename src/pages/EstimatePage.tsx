import { useState, type FormEvent } from 'react'
import { Link } from '../utils/router'
import { usePageMeta } from '../utils/router'
import { Icon } from '../components/ui/Icon'

type FormState = {
  fullName: string
  phone: string
  email: string
  zip: string
  city: string
  state: string
  service: string
  projectType: string
  description: string
  preferredContact: string
  preferredTime: string
}

type Errors = Partial<Record<keyof FormState, string>>

const initial: FormState = {
  fullName: '',
  phone: '',
  email: '',
  zip: '',
  city: '',
  state: '',
  service: '',
  projectType: '',
  description: '',
  preferredContact: '',
  preferredTime: '',
}

function validate(data: FormState): Errors {
  const e: Errors = {}
  if (!data.fullName.trim()) e.fullName = 'Name is required.'
  if (!data.phone.trim() && !data.email.trim()) {
    e.phone = 'Provide at least a phone number or email.'
    e.email = 'Provide at least a phone number or email.'
  }
  if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    e.email = 'Enter a valid email address.'
  }
  if (data.zip.trim() && !/^\d{5}(-\d{4})?$/.test(data.zip.trim())) {
    e.zip = 'Enter a 5-digit ZIP code.'
  }
  if (!data.description.trim()) e.description = 'Please describe what you need help with.'
  return e
}

export function EstimatePage() {
  usePageMeta(
    'Request an Estimate',
    'Request a roofing estimate from Oceanic Roofing. Frontend form preview — no fake submission.'
  )

  const [form, setForm] = useState<FormState>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [summary, setSummary] = useState('')

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const lines = [
      'Oceanic Roofing — Estimate request summary',
      '----------------------------------------',
      `Name: ${form.fullName}`,
      `Phone: ${form.phone || '(not provided)'}`,
      `Email: ${form.email || '(not provided)'}`,
      `ZIP: ${form.zip || '(not provided)'}`,
      `City/State: ${[form.city, form.state].filter(Boolean).join(', ') || '(not provided)'}`,
      `Service interest: ${form.service || '(not specified)'}`,
      `Project type: ${form.projectType || '(not specified)'}`,
      `Preferred contact: ${form.preferredContact || '(not specified)'}`,
      `Preferred time note: ${form.preferredTime || '(none)'}`,
      '',
      'Description:',
      form.description,
      '',
      'Note: This is a local summary only. No data was transmitted to a server.',
    ]
    setSummary(lines.join('\n'))
    setSubmitted(true)
  }

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary)
    } catch {
      
    }
  }

  if (submitted) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: '40rem' }}>
          <div className="form-result glass-elevated success rainbow-edge">
            <Icon name="check" size={40} decorative style={{ margin: '0 auto 1rem', color: 'var(--rainbow-green)' }} />
            <h1 style={{ fontSize: 'var(--text-2xl)' }}>Summary ready</h1>
            <p>
              This form is a <strong>frontend preview</strong>. No message was sent to a server.
              Copy the summary below to share with Oceanic Roofing once a contact channel is
              configured, or keep it for your records.
            </p>
            <pre
              style={{
                textAlign: 'left',
                padding: 'var(--space-4)',
                background: 'var(--glass-subtle)',
                borderRadius: 'var(--radius)',
                fontSize: 'var(--text-xs)',
                overflow: 'auto',
                whiteSpace: 'pre-wrap',
                color: 'var(--text-secondary)',
                marginBottom: 'var(--space-6)',
              }}
            >
              {summary}
            </pre>
            <div className="hero-actions" style={{ justifyContent: 'center' }}>
              <button type="button" className="btn btn-primary" onClick={copySummary}>
                <Icon name="copy" size={16} decorative />
                Copy summary
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setSubmitted(false)
                  setForm(initial)
                  setSummary('')
                }}
              >
                Start over
              </button>
            </div>
          </div>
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
            <span>Request Estimate</span>
          </nav>
          <h1>Request an estimate</h1>
          <p style={{ maxWidth: '40rem', fontSize: 'var(--text-lg)' }}>
            Share basic project details. This form validates on the client and produces a local
            summary — it does not transmit data until a real destination is configured by the owner.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '36rem' }}>
          <form className="glass-elevated" style={{ padding: 'var(--space-8)', borderRadius: 'var(--radius-xl)' }} onSubmit={onSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="fullName">
                Full name <span aria-hidden="true">*</span>
              </label>
              <input
                id="fullName"
                name="name"
                className="form-input"
                autoComplete="name"
                value={form.fullName}
                onChange={(e) => update('fullName', e.target.value)}
                aria-invalid={!!errors.fullName}
                aria-describedby={errors.fullName ? 'err-fullName' : undefined}
              />
              {errors.fullName && (
                <span id="err-fullName" className="form-error" role="alert">
                  {errors.fullName}
                </span>
              )}
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="phone">
                  Phone
                </label>
                <input
                  id="phone"
                  name="tel"
                  type="tel"
                  className="form-input"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? 'err-phone' : undefined}
                />
                {errors.phone && (
                  <span id="err-phone" className="form-error" role="alert">
                    {errors.phone}
                  </span>
                )}
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="form-input"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                />
                {errors.email && (
                  <span id="err-email" className="form-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="zip">
                  Property ZIP
                </label>
                <input
                  id="zip"
                  name="postal-code"
                  className="form-input"
                  autoComplete="postal-code"
                  inputMode="numeric"
                  value={form.zip}
                  onChange={(e) => update('zip', e.target.value)}
                  aria-invalid={!!errors.zip}
                  aria-describedby={errors.zip ? 'err-zip' : undefined}
                />
                {errors.zip && (
                  <span id="err-zip" className="form-error" role="alert">
                    {errors.zip}
                  </span>
                )}
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="city">
                  City
                </label>
                <input
                  id="city"
                  name="address-level2"
                  className="form-input"
                  autoComplete="address-level2"
                  value={form.city}
                  onChange={(e) => update('city', e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="state">
                State
              </label>
              <input
                id="state"
                name="address-level1"
                className="form-input"
                autoComplete="address-level1"
                value={form.state}
                onChange={(e) => update('state', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="service">
                Service interest
              </label>
              <select
                id="service"
                className="form-select"
                value={form.service}
                onChange={(e) => update('service', e.target.value)}
              >
                <option value="">Select…</option>
                <option value="replacement">Roof replacement</option>
                <option value="repair">Roof repair</option>
                <option value="inspection">Roof inspection</option>
                <option value="storm">Storm damage</option>
                <option value="other">Other / not sure</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="projectType">
                Project type
              </label>
              <select
                id="projectType"
                className="form-select"
                value={form.projectType}
                onChange={(e) => update('projectType', e.target.value)}
              >
                <option value="">Select…</option>
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="unsure">Not sure</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="description">
                Description <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="description"
                className="form-textarea"
                rows={5}
                value={form.description}
                onChange={(e) => update('description', e.target.value)}
                placeholder="What are you seeing? When did it start? Any other context that helps."
                aria-invalid={!!errors.description}
                aria-describedby={errors.description ? 'err-description' : undefined}
              />
              {errors.description && (
                <span id="err-description" className="form-error" role="alert">
                  {errors.description}
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="preferredContact">
                Preferred contact channel
              </label>
              <select
                id="preferredContact"
                className="form-select"
                value={form.preferredContact}
                onChange={(e) => update('preferredContact', e.target.value)}
              >
                <option value="">Select…</option>
                <option value="phone">Phone</option>
                <option value="email">Email</option>
                <option value="whatsapp">WhatsApp</option>
                <option value="any">Any</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="preferredTime">
                Preferred time note (optional)
              </label>
              <input
                id="preferredTime"
                className="form-input"
                value={form.preferredTime}
                onChange={(e) => update('preferredTime', e.target.value)}
                placeholder="e.g. weekdays after 4pm"
              />
              <span className="form-hint">This is not a booking confirmation.</span>
            </div>

            <p className="text-muted" style={{ fontSize: 'var(--text-xs)', marginBottom: 'var(--space-6)' }}>
              By submitting, you understand this is a local preview form. No personal data is stored
              in the browser beyond this session, and nothing is sent to a server. See our{' '}
              <Link to="/privacy">Privacy</Link> draft for more.
            </p>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              Create local summary
            </button>
          </form>
        </div>
      </section>
    </>
  )
}

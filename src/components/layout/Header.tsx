

import { useEffect, useId, useRef, useState } from 'react'
import { primaryNav } from '../../config/navigation'
import { getPhoneHref, getWhatsAppUrl, siteConfig } from '../../config/site'
import { Link, useNavigate, usePath } from '../../utils/router'
import { Icon } from '../ui/Icon'
import { Logo } from '../ui/Logo'

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const path = usePath()
  const navigate = useNavigate()
  const menuId = useId()
  const drawerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const phoneHref = getPhoneHref()
  const waUrl = getWhatsAppUrl('Hi, I have a question about my roof.')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  
  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
  }, [path])

  
  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  
  useEffect(() => {
    if (mobileOpen && drawerRef.current) {
      const first = drawerRef.current.querySelector('a, button') as HTMLElement | null
      first?.focus()
    }
  }, [mobileOpen])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Logo />

        <nav className="desktop-nav" aria-label="Primary">
          <ul className="nav-list">
            {primaryNav.map((item) =>
              item.children ? (
                <li
                  key={item.href}
                  className="nav-item has-mega"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    className="nav-link nav-mega-trigger"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() => setServicesOpen((v) => !v)}
                  >
                    {item.label}
                    <Icon name="chevron-down" size={16} decorative />
                  </button>
                  {servicesOpen && (
                    <div className="mega-menu glass-elevated rainbow-edge" role="region" aria-label="Roofing services">
                      <div className="mega-grid">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            to={child.href}
                            className="mega-link"
                            onClick={() => setServicesOpen(false)}
                          >
                            <span className="mega-label">{child.label}</span>
                            {child.description && (
                              <span className="mega-desc">{child.description}</span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ) : (
                <li key={item.href} className="nav-item">
                  <Link to={item.href} className="nav-link">
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="header-actions">
          {phoneHref && (
            <a href={phoneHref} className="header-contact btn btn-ghost btn-sm" aria-label={`Call ${siteConfig.contact.phoneDisplay}`}>
              <Icon name="phone" size={18} decorative />
              <span className="hide-sm">{siteConfig.contact.phoneDisplay}</span>
            </a>
          )}
          {waUrl && (
            <a
              href={waUrl}
              className="header-contact btn btn-ghost btn-sm"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
            >
              <Icon name="message" size={18} decorative />
              <span className="hide-sm">WhatsApp</span>
            </a>
          )}
          <Link to="/request-estimate" className="btn btn-primary btn-sm">
            Request Estimate
          </Link>
          <button
            ref={triggerRef}
            type="button"
            className="mobile-trigger btn btn-ghost"
            aria-expanded={mobileOpen}
            aria-controls={menuId}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <Icon name={mobileOpen ? 'x' : 'menu'} size={22} className="mobile-menu-svg mobile-menu-svg--toggle" />
          </button>
        </div>
      </div>

      
      {mobileOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
      <div
        id={menuId}
        ref={drawerRef}
        className={`mobile-drawer glass-modal ${mobileOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        hidden={!mobileOpen}
      >
        <div className="mobile-drawer-header">
          <Logo size="sm" />
          <button
            type="button"
            className="btn btn-ghost"
            aria-label="Close menu"
            onClick={() => {
              setMobileOpen(false)
              triggerRef.current?.focus()
            }}
          >
            <Icon name="x" size={22} className="mobile-menu-svg mobile-menu-svg--close" />
          </button>
        </div>
        <nav aria-label="Mobile primary">
          <ul className="mobile-nav-list">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className="mobile-nav-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="mobile-sub">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          to={c.href}
                          className="mobile-sub-link"
                          onClick={() => setMobileOpen(false)}
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-drawer-cta">
          <button
            type="button"
            className="btn btn-primary btn-lg"
            style={{ width: '100%' }}
            onClick={() => {
              setMobileOpen(false)
              navigate('/request-estimate')
            }}
          >
            Request an Estimate
          </button>
        </div>
      </div>
    </header>
  )
}

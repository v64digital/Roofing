

import { footerColumns, footerShortcuts } from '../../config/navigation'
import {
  getEmailHref,
  getPhoneHref,
  getWhatsAppUrl,
  hasPublicContact,
  siteConfig,
} from '../../config/site'
import { Link } from '../../utils/router'
import { Icon, type IconName } from '../ui/Icon'
import { Logo } from '../ui/Logo'

const iconMap: Record<(typeof footerShortcuts)[number]['icon'], IconName> = {
  home: 'home',
  layers: 'layers',
  images: 'images',
  clipboard: 'clipboard',
  message: 'message',
}

const socialIcons: { name: IconName; label: string }[] = [
  { name: 'tiktok', label: 'TikTok' },
  { name: 'facebook', label: 'Facebook' },
  { name: 'youtube', label: 'YouTube' },
  { name: 'instagram', label: 'Instagram' },
  { name: 'linkedin', label: 'LinkedIn' },
  { name: 'x-social', label: 'X' },
  { name: 'pinterest', label: 'Pinterest' },
  { name: 'threads', label: 'Threads' },
  { name: 'telegram', label: 'Telegram' },
  { name: 'reddit', label: 'Reddit' },
  { name: 'snapchat', label: 'Snapchat' },
]

export function Footer() {
  const year = new Date().getFullYear()
  const phoneHref = getPhoneHref()
  const emailHref = getEmailHref()
  const waUrl = getWhatsAppUrl()

  return (
    <footer className="site-footer">
      
      <div className="footer-shortcuts">
        <div className="container">
          <nav aria-label="Quick links">
            <ul className="shortcut-list">
              {footerShortcuts.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="shortcut-link rainbow-edge glass">
                    <Icon name={iconMap[item.icon]} size={22} decorative />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="footer-main">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Logo size="sm" />
            <p className="footer-tagline">
              Premium coastal craftsmanship with a calm, modern approach to roofing.
            </p>
            {hasPublicContact() && (
              <div className="footer-contact">
                {phoneHref && siteConfig.contact.phoneDisplay && (
                  <a href={phoneHref} className="footer-contact-link">
                    <Icon name="phone" size={16} decorative />
                    {siteConfig.contact.phoneDisplay}
                  </a>
                )}
                {emailHref && siteConfig.contact.email && (
                  <a href={emailHref} className="footer-contact-link">
                    <Icon name="mail" size={16} decorative />
                    {siteConfig.contact.email}
                  </a>
                )}
                {waUrl && (
                  <a
                    href={waUrl}
                    className="footer-contact-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="message" size={16} decorative />
                    WhatsApp: +2348071038973
                  </a>
                )}
              </div>
            )}
            <div className="footer-socials" aria-label="Social media profiles">
              {siteConfig.socialLinks.map((link, index) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="footer-social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  title={link.label}
                >
                  <Icon name={socialIcons[index].name} size={20} decorative />
                </a>
              ))}
            </div>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title} className="footer-col">
              <h3 className="footer-col-title">{col.title}</h3>
              <ul className="footer-col-list">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link to={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-developer" aria-label="Website designer and developer">
        <div className="container footer-developer-inner">
          <img
            className="developer-logo"
            src={siteConfig.developer.image}
            alt="V64 Digital"
            loading="lazy"
          />
          <span className="footer-developer-label">Website Designed &amp; Developed By</span>
          <a
            className="footer-developer-name"
            href={siteConfig.developer.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {siteConfig.developer.name}
          </a>
          <a
            className="footer-developer-domain"
            href={siteConfig.developer.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {siteConfig.developer.domain}
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="copyright">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="footer-note text-muted">
            Draft site for development. Contact details and service claims require owner verification before public launch.
          </p>
        </div>
      </div>
    </footer>
  )
}

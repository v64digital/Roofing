

import { Link } from '../../utils/router'

export function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const heights = { sm: 28, md: 36, lg: 44 }
  const h = heights[size]

  return (
    <Link to="/" className="logo" aria-label="Oceanic Roofing — Home">
      <img
        src="/images/roofing-logo.png"
        alt=""
        aria-hidden="true"
        className="logo-image"
        style={{ height: h, width: 'auto' }}
      />
      <span className="logo-text">
        <span className="logo-name">Oceanic</span>
        <span className="logo-sub">Roofing</span>
      </span>
    </Link>
  )
}

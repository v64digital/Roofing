import { siteConfig } from '../../config/site'

type Aspect = '16/9' | '4/3' | '3/2' | '1/1' | '21/9'

const aspectMap: Record<Aspect, string> = {
  '16/9': '56.25%',
  '4/3': '75%',
  '3/2': '66.67%',
  '1/1': '100%',
  '21/9': '42.86%',
}

const images = {
  'hero-main': { src: siteConfig.images.hero, alt: 'Roof on a coastal home' },
  hero: { src: siteConfig.images.hero, alt: 'Roof on a coastal home' },
  approach: { src: siteConfig.images.approach, alt: 'Roofing craftsmanship detail' },
  storm: { src: siteConfig.images.stormPanel, alt: 'Weathered roof detail' },
  'storm-leak': { src: siteConfig.images.stormLeak, alt: 'Roof leak damage' },
  'about-team': { src: siteConfig.images.aboutTeam, alt: 'Roofing team at work' },
  'service-roof-replacement': {
    src: siteConfig.images.serviceReplacement,
    alt: 'Roof replacement in progress',
  },
  'service-roof-repair': { src: siteConfig.images.serviceRepair, alt: 'Roof repair work' },
  'service-roof-inspection': {
    src: siteConfig.images.serviceInspection,
    alt: 'Roof inspection in progress',
  },
  'service-residential-roofing': {
    src: siteConfig.images.hero,
    alt: 'Residential roofing work',
  },
  'service-commercial-roofing': {
    src: siteConfig.images.commercial,
    alt: 'Commercial roofing work',
  },
  'service-gutters': { src: siteConfig.images.gutters, alt: 'Gutters and downspouts' },
}

function resolveImage(id?: string) {
  if (!id) return images['hero-main']
  if (id in images) return images[id as keyof typeof images]
  if (id.startsWith('proj-detail-') || id.startsWith('proj-')) {
    return { src: siteConfig.images.project, alt: 'Completed roofing project' }
  }
  if (id.startsWith('service-')) {
    return { src: siteConfig.images.serviceInspection, alt: 'Roofing service in progress' }
  }
  return images['hero-main']
}

export function SiteImage({
  id,
  aspect = '4/3',
  className = '',
}: {
  id?: string
  aspect?: Aspect
  className?: string
}) {
  const image = resolveImage(id)

  return (
    <div className={`site-image ${className}`.trim()} style={{ paddingBottom: aspectMap[aspect] }}>
      <img src={image.src} alt={image.alt} loading="lazy" />
    </div>
  )
}

import { Link, useParams } from '../utils/router'
import { usePageMeta } from '../utils/router'
import { Icon } from '../components/ui/Icon'
import { siteConfig } from '../config/site'
import { SiteImage } from '../components/ui/SiteImage'

export function ProjectsPage() {
  usePageMeta(
    'Projects',
    'Oceanic Roofing project gallery — real approved projects only. Honest empty state until records are supplied.'
  )

  const projects = siteConfig.projects

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Projects</span>
          </nav>
          <h1>Projects</h1>
          <p style={{ maxWidth: '40rem', fontSize: 'var(--text-lg)' }}>
            A gallery of real, owner-approved work. We do not display stock photography or invented
            case studies.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {projects.length === 0 ? (
            <div className="empty-state glass">
              <Icon name="images" size={48} decorative />
              <h2>No projects published yet</h2>
              <p className="text-muted mb-6">
                When approved project photos and details are ready, they will appear here with honest
                descriptions of scope and location.
              </p>
              <Link to="/request-estimate" className="btn btn-primary">
                Request an Estimate
              </Link>
            </div>
          ) : (
            <div className="grid-3">
              {projects.map((p) => (
                <Link key={p.slug} to={`/projects/${p.slug}`} className="service-card glass card-lift">
                  <SiteImage id={`proj-${p.slug}`} aspect="4/3" />
                  <h3 style={{ marginTop: 'var(--space-4)' }}>{p.title}</h3>
                  {(p.city || p.state) && (
                    <p className="text-muted" style={{ fontSize: 'var(--text-sm)' }}>
                      {[p.city, p.state].filter(Boolean).join(', ')}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = siteConfig.projects.find((p) => p.slug === slug)

  usePageMeta(
    project?.title ?? 'Project',
    project?.summary ?? 'Project detail — Oceanic Roofing'
  )

  if (!project) {
    return (
      <section className="section">
        <div className="container text-center">
          <h1>Project not found</h1>
          <p className="text-muted mb-6">This project is not in the published list.</p>
          <Link to="/projects" className="btn btn-secondary">
            Back to projects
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
            <Link to="/projects">Projects</Link>
            <span className="breadcrumb-sep">/</span>
            <span>{project.title}</span>
          </nav>
          <h1>{project.title}</h1>
          {(project.city || project.state) && (
            <p className="text-muted">{[project.city, project.state].filter(Boolean).join(', ')}</p>
          )}
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: '48rem' }}>
          <SiteImage id={`proj-detail-${project.slug}`} aspect="16/9" />
          {project.summary && <p style={{ marginTop: 'var(--space-6)' }}>{project.summary}</p>}
          {project.materials && (
            <p>
              <strong>Materials:</strong> {project.materials}
            </p>
          )}
        </div>
      </section>
    </>
  )
}

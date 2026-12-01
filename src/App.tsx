import { Layout } from './components/layout/Layout'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { EstimatePage } from './pages/EstimatePage'
import { FaqsPage } from './pages/FaqsPage'
import { HomePage } from './pages/HomePage'
import {
  AccessibilityPage,
  NotFoundPage,
  PrivacyPage,
  TermsPage,
} from './pages/LegalPages'
import { ProcessPage } from './pages/ProcessPage'
import { ProjectDetailPage, ProjectsPage } from './pages/ProjectsPage'
import { ResourceDetailPage, ResourcesPage } from './pages/ResourcesPage'
import { RoofTypesPage } from './pages/RoofTypesPage'
import {
  commercialRoofing,
  guttersService,
  residentialRoofing,
  roofInspection,
  roofRepair,
  roofReplacement,
  ServiceDetailPage,
} from './pages/ServiceDetailPage'
import { ServiceAreaDetailPage, ServiceAreasPage } from './pages/ServiceAreasPage'
import { ServicesPage } from './pages/ServicesPage'
import { StormDamagePage } from './pages/StormDamagePage'
import { Router, Routes } from './utils/router'

const routes = [
  { path: '/', element: <HomePage /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/roofing-services', element: <ServicesPage /> },
  { path: '/roof-replacement', element: <ServiceDetailPage content={roofReplacement} /> },
  { path: '/roof-repair', element: <ServiceDetailPage content={roofRepair} /> },
  { path: '/roof-inspection', element: <ServiceDetailPage content={roofInspection} /> },
  { path: '/storm-damage', element: <StormDamagePage /> },
  { path: '/roof-types', element: <RoofTypesPage /> },
  { path: '/residential-roofing', element: <ServiceDetailPage content={residentialRoofing} /> },
  { path: '/commercial-roofing', element: <ServiceDetailPage content={commercialRoofing} /> },
  { path: '/gutters', element: <ServiceDetailPage content={guttersService} /> },
  { path: '/projects', element: <ProjectsPage /> },
  { path: '/projects/:slug', element: <ProjectDetailPage /> },
  { path: '/our-process', element: <ProcessPage /> },
  { path: '/service-areas', element: <ServiceAreasPage /> },
  { path: '/service-areas/:slug', element: <ServiceAreaDetailPage /> },
  { path: '/roofing-resources', element: <ResourcesPage /> },
  { path: '/roofing-resources/:slug', element: <ResourceDetailPage /> },
  { path: '/faqs', element: <FaqsPage /> },
  { path: '/contact', element: <ContactPage /> },
  { path: '/request-estimate', element: <EstimatePage /> },
  { path: '/privacy', element: <PrivacyPage /> },
  { path: '/terms', element: <TermsPage /> },
  { path: '/accessibility', element: <AccessibilityPage /> },
]

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes routes={routes} fallback={<NotFoundPage />} />
      </Layout>
    </Router>
  )
}

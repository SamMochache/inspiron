import React, { useEffect, useState } from 'react'
import HomePage from './pages/HomePage'
import { AboutPage, ProjectsPage, ProcessPage, PrivacyPage, EnquiriesAdminPage } from './pages/ContentPages'
import ServicesPage from './pages/ServicesPage'
import ResidentialPage from './pages/ResidentialPage'
import CommercialPage from './pages/CommercialPage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import ContactPage from './pages/ContactPage'
import { usePageSeo } from './shared/seo'
import type { Navigate, PageKey } from './shared/site'

const ROUTES: Record<string, PageKey> = {
  '/': 'home', '/home': 'home', '/about': 'about', '/services': 'services',
  '/residential': 'residential', '/commercial': 'commercial', '/hvac': 'hvac',
  '/refrigeration': 'refrigeration', '/maintenance': 'maintenance', '/projects': 'projects',
  '/process': 'process', '/contact': 'contact', '/privacy': 'privacy', '/enquiries': 'admin',
}
const PATHS: Record<PageKey, string> = {
  home: '/', about: '/about', services: '/services', residential: '/residential',
  commercial: '/commercial', hvac: '/hvac', refrigeration: '/refrigeration',
  maintenance: '/maintenance', projects: '/projects', process: '/process',
  contact: '/contact', privacy: '/privacy', admin: '/enquiries',
}

export default function App() {
  const [path, setPath] = useState(() => window.location.pathname.replace(/\/$/, '') || '/')
  const [customer, setCustomer] = useState<'residential' | 'commercial' | ''>('')
  const page = ROUTES[path] ?? 'home'
  usePageSeo(page)
  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname.replace(/\/$/, '') || '/')
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])
  const navigate: Navigate = (next, options) => {
    if (options?.customer) setCustomer(options.customer)
    else if (next === 'residential' || next === 'commercial') setCustomer(next)
    const nextPath = PATHS[next]
    if (window.location.pathname !== nextPath) window.history.pushState({}, '', nextPath)
    setPath(nextPath)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  switch (page) {
    case 'about': return <AboutPage onNavigate={navigate} />
    case 'services': return <ServicesPage onNavigate={navigate} />
    case 'residential': return <ResidentialPage onNavigate={navigate} />
    case 'commercial': return <CommercialPage onNavigate={navigate} />
    case 'hvac': case 'refrigeration': case 'maintenance':
      return <ServiceDetailPage service={page} audience={customer || 'residential'} onNavigate={navigate} />
    case 'projects': return <ProjectsPage onNavigate={navigate} />
    case 'process': return <ProcessPage onNavigate={navigate} />
    case 'contact': return <ContactPage customer={customer} onNavigate={navigate} />
    case 'privacy': return <PrivacyPage onNavigate={navigate} />
    case 'admin': return <EnquiriesAdminPage onNavigate={navigate} />
    default: return <HomePage onNavigate={navigate} />
  }
}

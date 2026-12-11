import { useEffect } from 'react'
import type { PageKey } from './site'

const SITE_NAME = 'Empowered Technologies'
const DEFAULT_IMAGE = '/images/empowered-technologies-logo.svg'

type SeoEntry = { title: string; description: string; path: string; robots?: string }

const SEO: Partial<Record<PageKey, SeoEntry>> = {
  home: { path: '/', title: 'HVAC & Refrigeration Services in Nairobi, Kenya | ET', description: 'Explore residential and commercial HVAC, air conditioning, refrigeration and maintenance services in Nairobi, Kenya. Discuss your requirements with our team.' },
  about: { path: '/about', title: 'About Empowered Technologies | HVAC Nairobi, Kenya', description: 'Learn about Empowered Technologies and our considered approach to HVAC, refrigeration and technical maintenance for homes and businesses in Nairobi, Kenya.' },
  services: { path: '/services', title: 'HVAC, Refrigeration & Maintenance in Nairobi, Kenya', description: 'Explore HVAC installation, air conditioning, refrigeration and maintenance services for residential and commercial properties across Nairobi, Kenya. Talk to us.' },
  residential: { path: '/residential', title: 'Home Air Conditioning & HVAC Services in Nairobi, Kenya | ET', description: 'Explore residential air conditioning, HVAC, refrigeration and servicing options for homes in Nairobi, Kenya, with practical guidance for your property.' },
  commercial: { path: '/commercial', title: 'Commercial HVAC & Refrigeration Services in Nairobi, Kenya', description: 'Explore commercial HVAC, cooling, refrigeration and planned maintenance solutions for workplaces and business properties across Nairobi, Kenya. View options.' },
  hvac: { path: '/hvac', title: 'Air Conditioning & HVAC Services in Nairobi, Kenya', description: 'Discuss air conditioning installation, repair, servicing and HVAC requirements for residential and commercial properties across Nairobi, Kenya. Speak with us.' },
  refrigeration: { path: '/refrigeration', title: 'Refrigeration Services & Maintenance in Nairobi, Kenya', description: 'Explore refrigeration assessment, repair, installation and maintenance for homes and commercial operations across Nairobi, Kenya. Contact our team today.' },
  maintenance: { path: '/maintenance', title: 'HVAC & Refrigeration Maintenance Services in Nairobi, Kenya', description: 'Plan air conditioning, HVAC and refrigeration servicing to support reliable operation in residential and commercial properties across Nairobi, Kenya. Enquire.' },
  projects: { path: '/projects', title: 'HVAC & Refrigeration Projects in Nairobi, Kenya | ET', description: 'See the case-study format for HVAC, refrigeration and maintenance work. Verified Empowered Technologies projects will be added when approved for publication.' },
  process: { path: '/process', title: 'Our HVAC Service & Maintenance Process in Nairobi | Kenya', description: 'Understand how we clarify requirements, assess HVAC and refrigeration systems, agree a work scope and explain next steps for Nairobi properties in Kenya.' },
  contact: { path: '/contact', title: 'Request an HVAC or Refrigeration Quote in Nairobi | Kenya', description: 'Tell Empowered Technologies about your HVAC, air conditioning or refrigeration requirements and request a discussion for your Nairobi home or business.' },
  privacy: { path: '/privacy', title: 'Privacy Policy | Empowered Technologies Kenya Site', description: 'Read how Empowered Technologies Limited describes personal data, privacy rights, security, service providers and website use under Kenyan data protection law.' },
  admin: { path: '/enquiries', title: 'Staff Enquiry Workspace | Empowered Technologies', description: 'Private staff enquiry workspace.', robots: 'noindex, nofollow, noarchive' },
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attribute, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = href
}

export function usePageSeo(page: PageKey) {
  useEffect(() => {
    const entry = SEO[page] ?? SEO.home!
    const origin = window.location.origin
    const canonical = new URL(entry.path, origin).toString()
    const image = new URL(DEFAULT_IMAGE, origin).toString()
    document.title = entry.title
    upsertMeta('name', 'description', entry.description)
    upsertMeta('name', 'robots', entry.robots ?? 'index, follow, max-image-preview:large')
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', entry.title)
    upsertMeta('name', 'twitter:description', entry.description)
    upsertMeta('name', 'twitter:image', image)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('property', 'og:locale', 'en_KE')
    upsertMeta('property', 'og:title', entry.title)
    upsertMeta('property', 'og:description', entry.description)
    upsertMeta('property', 'og:url', canonical)
    upsertMeta('property', 'og:image', image)
    upsertLink('canonical', canonical)

    const breadcrumbs = [{ name: 'Home', item: new URL('/', origin).toString() }]
    if (entry.path !== '/') breadcrumbs.push({ name: entry.title.split('|')[0].trim(), item: canonical })
    const graph = [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': `${origin}/#organization`,
        name: SITE_NAME,
        legalName: 'Empowered Technologies Limited',
        url: origin,
        logo: new URL(DEFAULT_IMAGE, origin).toString(),
        sameAs: ['https://www.instagram.com/fyxtech/'],
        address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
        areaServed: [{ '@type': 'City', name: 'Nairobi' }, { '@type': 'Country', name: 'Kenya' }],
        knowsAbout: ['Heating, ventilation and air conditioning', 'Air conditioning', 'Refrigeration', 'Technical maintenance'],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        url: origin,
        name: SITE_NAME,
        inLanguage: 'en-KE',
        publisher: { '@id': `${origin}/#organization` },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, index) => ({
          '@type': 'ListItem', position: index + 1, name: item.name, item: item.item,
        })),
      },
    ]
    let script = document.getElementById('site-structured-data') as HTMLScriptElement | null
    if (!script) {
      script = document.createElement('script')
      script.id = 'site-structured-data'
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
  }, [page])
}

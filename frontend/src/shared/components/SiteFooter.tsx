import React from 'react'
import { Instagram } from 'lucide-react'
import { Logo } from './Logo'
import { Container } from './Primitives'
import { COMPANY, type Navigate, type PageKey } from '../site'

export function SiteFooter({ onNavigate }: { onNavigate: Navigate }) {
  const col = (title: string, items: [string, PageKey][]) => (
    <div>
      <p className="mb-4 font-sans text-xs text-stone">{title}</p>
      <ul className="space-y-2.5">
        {items.map(([label, page]) => (
          <li key={label}>
            <button type="button" onClick={() => onNavigate(page)} className="text-left font-sans text-sm text-ivory/80 transition-colors duration-150 ease-out hover:text-ivory">
              {label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <footer className="bg-graphite text-ivory">
      <Container className="pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" onClick={() => onNavigate('home')} />
            <p className="mt-6 max-w-sm font-sans text-sm leading-relaxed text-ivory/70">
              Empowered Technologies Limited provides heating, ventilation, air conditioning, refrigeration and technical maintenance services for homes and commercial properties.
            </p>
            <a
              href={COMPANY.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 font-sans text-sm text-ivory/80 transition-colors duration-150 ease-out hover:text-ivory"
            >
              <Instagram className="h-4 w-4" aria-hidden /> {COMPANY.instagramHandle}
            </a>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {col('Company', [
              ['Home', 'home'],
              ['About', 'about'],
              ['Projects', 'projects'],
              ['Our process', 'process'],
              ['Contact', 'contact'],
            ])}
            {col('Residential', [
              ['Overview', 'residential'],
              ['Air conditioning', 'hvac'],
              ['Refrigeration', 'refrigeration'],
              ['Servicing', 'maintenance'],
            ])}
            {col('Commercial', [
              ['Overview', 'commercial'],
              ['Commercial HVAC', 'hvac'],
              ['Refrigeration', 'refrigeration'],
              ['Planned maintenance', 'maintenance'],
            ])}
            <div>
              <p className="mb-4 font-sans text-xs text-stone">Contact</p>
              <dl className="space-y-2.5 font-sans text-sm">
                <ContactLine label="Telephone" value={COMPANY.phone} href={COMPANY.phone ? `tel:${COMPANY.phone}` : undefined} />
                <ContactLine label="Email" value={COMPANY.email} href={COMPANY.email ? `mailto:${COMPANY.email}` : undefined} />
                <ContactLine label="Location" value={COMPANY.address} />
              </dl>
              <button type="button" onClick={() => onNavigate('contact')} className="mt-4 border-b border-white/30 pb-0.5 font-sans text-sm text-ivory transition-colors duration-150 ease-out hover:border-ivory">
                Send an enquiry
              </button>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-6 font-sans text-xs text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.</p>
          <div className="flex gap-6">
            <button type="button" onClick={() => onNavigate('privacy')} className="hover:text-ivory">Privacy Policy</button>
            <button type="button" onClick={() => onNavigate('admin')} className="hover:text-ivory">Staff: enquiries</button>
          </div>
        </div>
      </Container>
    </footer>
  )
}

function ContactLine({ label, value, href }: { label: string; value: string | null; href?: string }) {
  return (
    <div>
      <dt className="sr-only">{label}</dt>
      <dd>
        {value ? (
          href ? <a href={href} className="text-ivory/80 hover:text-ivory">{value}</a> : <span className="text-ivory/80">{value}</span>
        ) : (
          <span className="text-ivory/50">{label} — to be confirmed</span>
        )}
      </dd>
    </div>
  )
}

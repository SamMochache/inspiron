import React from 'react'
import { SiteShell, PageHero, CtaBand } from '../shared/components/Sections'
import { Container, Photo, Marker, TextLink } from '../shared/components/Primitives'
import { IMG, type Navigate, type PageKey } from '../shared/site'

type Props = { onNavigate?: Navigate }

export default function Services(props: Props) {
  const { onNavigate = () => {} } = props
  return (
    <SiteShell current="services" onNavigate={onNavigate}>
      <PageHero
        crumb="Services"
        title="Technical Solutions. Thoughtfully Delivered."
        lede="Three disciplines, delivered for homes and for commercial properties. Choose a service, or start from the kind of property you manage."
        onNavigate={onNavigate}
      />

      <Container className="pb-24">
        {SERVICES.map((s, i) => (
          <article key={s.page} className="grid gap-8 border-t border-hairline py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
            <div className="lg:col-span-5">
              <Photo src={s.img} alt={s.alt} ratio="aspect-[4/3]" />
            </div>
            <div className="flex flex-col lg:col-span-6 lg:col-start-7">
              <span className="font-display text-xs tabular-nums text-mineral">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="mt-2 font-display text-3xl font-light tracking-tight sm:text-4xl">{s.title}</h2>
              <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-ink-soft">{s.body}</p>
              <dl className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="border-t border-hairline pt-4">
                  <dt className="font-sans text-xs text-mineral">For homes</dt>
                  <dd className="mt-2 font-sans text-sm leading-relaxed text-ink-soft">{s.home}</dd>
                </div>
                <div className="border-t border-hairline pt-4">
                  <dt className="font-sans text-xs text-mineral">For businesses</dt>
                  <dd className="mt-2 font-sans text-sm leading-relaxed text-ink-soft">{s.business}</dd>
                </div>
              </dl>
              <div className="mt-8">
                <TextLink onClick={() => onNavigate(s.page)}>{s.cta}</TextLink>
              </div>
            </div>
          </article>
        ))}
      </Container>

      <section className="border-t border-hairline">
        <Container className="py-20">
          <Marker n="—" label="Start from your property" />
          <div className="mt-8 grid gap-px bg-hairline sm:grid-cols-2">
            {[
              ['Residential', 'Comfort, designed around your home.', 'residential' as PageKey],
              ['Commercial', 'Better environments for better operations.', 'commercial' as PageKey],
            ].map(([l, t, p]) => (
              <button
                key={l}
                type="button"
                onClick={() => onNavigate(p as PageKey)}
                className="group bg-porcelain py-10 text-left transition-colors duration-200 ease-out hover:bg-limestone sm:px-8 sm:first:pl-0 sm:first:hover:pl-8"
              >
                <span className="font-sans text-xs text-mineral">{l}</span>
                <span className="mt-2 block font-display text-2xl font-light tracking-tight sm:text-3xl">{t}</span>
              </button>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand onNavigate={onNavigate} />
    </SiteShell>
  )
}

const SERVICES: {
  page: PageKey
  title: string
  body: string
  home: string
  business: string
  cta: string
  img: string
  alt: string
}[] = [
  {
    page: 'hvac',
    title: 'HVAC Solutions',
    body: 'Heating, ventilation and air conditioning selected for the space, installed to manufacturer guidance and commissioned so it performs as intended.',
    home: 'Split and multi-split air conditioning, repairs and upgrades for living spaces and bedrooms.',
    business: 'Office, retail and hospitality systems, ventilation and server-room cooling.',
    cta: 'HVAC Solutions',
    img: IMG.ductwork,
    alt: 'Ventilation ductwork along an office ceiling',
  },
  {
    page: 'refrigeration',
    title: 'Refrigeration Solutions',
    body: 'Installation, diagnosis and repair of refrigeration equipment, where reliable temperature control protects stock, food and operations.',
    home: 'Assessment and repair of domestic refrigeration where a technical fault is suspected.',
    business: 'Cold rooms, display cabinets, chillers and condensing units.',
    cta: 'Refrigeration Solutions',
    img: IMG.refrigeration,
    alt: 'Refrigeration compressor rack with copper pipework',
  },
  {
    page: 'maintenance',
    title: 'Technical Maintenance',
    body: 'Planned servicing and responsive repairs that keep equipment efficient, extend its working life and reduce unplanned downtime.',
    home: 'Periodic cleaning and servicing of home air-conditioning units.',
    business: 'Planned preventive maintenance schedules with service records.',
    cta: 'Maintenance Services',
    img: IMG.technician,
    alt: 'Technician checking refrigerant pressures on an outdoor unit',
  },
]

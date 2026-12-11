import React from 'react'
import { SiteShell, PageHero, ScopeList, CtaBand } from '../shared/components/Sections'
import { Container, Heading, Photo, Marker, TextLink } from '../shared/components/Primitives'
import { Faq, FAQ } from '../shared/components/Faq'
import { IMG, type Navigate, type PageKey } from '../shared/site'

type Props = { service?: string; audience?: 'residential' | 'commercial'; onNavigate?: Navigate }

/** One template for HVAC, Refrigeration and Maintenance — the `service` arg picks the page. */
export default function ServiceDetail(props: Props) {
  const { service, audience, onNavigate = () => {} } = { ...(typeof args === 'undefined' ? {} : args), ...props }
  const s = CONTENT[service as keyof typeof CONTENT] ?? CONTENT.hvac
  const forBusiness = audience === 'commercial'
  const others = (Object.keys(CONTENT) as (keyof typeof CONTENT)[]).filter((k) => k !== service)

  return (
    <SiteShell current={service as PageKey} onNavigate={onNavigate}>
      <PageHero crumb={s.crumb} title={s.title} lede={s.lede} image={s.hero} imageAlt={s.heroAlt} onNavigate={onNavigate} />

      <Container className="py-24 sm:py-32">
        <Marker n="01" label="Scope" />
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Heading size="md">{s.scopeTitle}</Heading>
            <div role="tablist" aria-label="Audience" className="mt-8 inline-flex border border-hairline p-1">
              {(['residential', 'commercial'] as const).map((a) => (
                <button
                  key={a}
                  type="button"
                  role="tab"
                  aria-selected={audience === a}
                  onClick={() => onNavigate(service as PageKey, { customer: a })}
                  className={`h-9 px-4 font-sans text-sm transition-colors duration-150 ease-out ${audience === a ? 'bg-graphite text-porcelain' : 'text-mineral hover:text-graphite'}`}
                >
                  {a === 'residential' ? 'For homes' : 'For businesses'}
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ScopeList items={forBusiness ? s.commercial : s.residential} />
          </div>
        </div>
      </Container>

      <section className="bg-graphite text-ivory">
        <Container className="grid gap-12 py-24 sm:py-32 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Marker n="02" label="What a visit includes" tone="light" />
            <Heading size="md" className="mt-8">{s.visitTitle}</Heading>
            <ul className="mt-8 font-sans text-[15px] leading-relaxed text-ivory/75">
              {s.visit.map((v) => (
                <li key={v} className="border-t border-white/12 py-3.5">{v}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Photo src={s.second} alt={s.secondAlt} ratio="aspect-[4/3]" />
          </div>
        </Container>
      </section>

      <Container className="py-24 sm:py-32">
        <Marker n="03" label="Questions" />
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <Heading size="lg" className="lg:col-span-4">Common questions.</Heading>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq items={s.faq.map((i) => FAQ[i])} />
          </div>
        </div>
      </Container>

      <section className="border-t border-hairline">
        <Container className="flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-sm text-mineral">Related services</p>
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            {others.map((k) => (
              <TextLink key={k} onClick={() => onNavigate(k as PageKey)}>{CONTENT[k].crumb}</TextLink>
            ))}
            <TextLink onClick={() => onNavigate(forBusiness ? 'commercial' : 'residential')}>{forBusiness ? 'Commercial overview' : 'Residential overview'}</TextLink>
          </div>
        </Container>
      </section>

      <CtaBand onNavigate={(p) => onNavigate(p, { customer: audience as 'residential' | 'commercial' })} title={s.ctaTitle} cta="Start a Conversation" />
    </SiteShell>
  )
}

export const args = {
  service: 'hvac',
  audience: 'residential',
}

export const argTypes = {
  service: { control: 'radio', options: ['hvac', 'refrigeration', 'maintenance'] },
  audience: { control: 'radio', options: ['residential', 'commercial'] },
}

const CONTENT = {
  hvac: {
    crumb: 'HVAC Solutions',
    title: 'Air, temperature and comfort — engineered together.',
    lede: 'Heating, ventilation and air conditioning selected for the space, installed with care and commissioned so it performs as intended.',
    hero: IMG.ductwork,
    heroAlt: 'Ventilation ductwork running along an office ceiling',
    scopeTitle: 'HVAC services',
    residential: [
      { title: 'Air-conditioning installation', body: 'Room-by-room advice on unit type and capacity, discreet positioning and a tidy, pressure-tested installation.' },
      { title: 'Repairs', body: 'Diagnosis of cooling, heating, drainage, noise and error-code faults before any repair is recommended.' },
      { title: 'Upgrades and replacements', body: 'Replacing ageing or inefficient units with appropriately sized modern equipment.' },
      { title: 'Ventilation', body: 'Guidance on improving air movement in kitchens, bathrooms and enclosed rooms.' },
    ],
    commercial: [
      { title: 'Commercial air conditioning', body: 'Systems for offices, retail and hospitality, scoped from a site assessment and commissioned on completion.' },
      { title: 'Ventilation and air quality', body: 'Assessment and improvement of mechanical ventilation in occupied spaces.' },
      { title: 'Critical cooling', body: 'Cooling for server, comms and equipment rooms where temperature stability matters.' },
      { title: 'Fault diagnosis', body: 'Systematic fault-finding on existing plant, with written findings and options.' },
    ],
    visitTitle: 'Measured, tested, explained.',
    visit: ['Survey of the space and existing equipment', 'Recommended options and a written quotation', 'Installation or repair to the agreed scope', 'Testing, commissioning and handover'],
    second: IMG.office,
    secondAlt: 'Office floor with linear ceiling air diffusers',
    faq: [0, 2, 4],
    ctaTitle: 'Discuss your HVAC requirement.',
  },
  refrigeration: {
    crumb: 'Refrigeration Solutions',
    title: 'Temperature control you can depend on.',
    lede: 'Refrigeration installation, diagnosis and repair for businesses and homes — treating reliability and correct temperature as critical.',
    hero: IMG.refrigeration,
    heroAlt: 'Commercial refrigeration compressor rack with copper pipework',
    scopeTitle: 'Refrigeration services',
    residential: [
      { title: 'Fault diagnosis', body: 'Investigation of domestic refrigeration that is not holding temperature, icing up or running continuously.' },
      { title: 'Repairs', body: 'Repairs where they are technically and economically sensible — with an honest view when replacement is better.' },
      { title: 'Advice', body: 'Guidance on placement, ventilation and use that affects how well refrigeration equipment performs.' },
    ],
    commercial: [
      { title: 'Cold rooms and storage', body: 'Installation, repair and servicing of cold rooms and freezer rooms.' },
      { title: 'Display refrigeration', body: 'Cabinets and counters for retail and hospitality, kept at stable temperature.' },
      { title: 'Condensing units and chillers', body: 'Diagnosis and repair of the plant that serves your refrigerated equipment.' },
      { title: 'Planned maintenance', body: 'Regular inspection and cleaning to reduce the risk of breakdown and stock loss.' },
    ],
    visitTitle: 'Reliability is the specification.',
    visit: ['Inspection of equipment and operating temperatures', 'Diagnosis of faults at their cause', 'Repair, replacement or upgrade to the agreed scope', 'Testing and a record of the work carried out'],
    second: IMG.plantRoom,
    secondAlt: 'Plant room with insulated pipework and pumps',
    faq: [0, 3, 4],
    ctaTitle: 'Discuss your refrigeration requirement.',
  },
  maintenance: {
    crumb: 'Maintenance Services',
    title: 'Performance that lasts beyond installation.',
    lede: 'Planned servicing and responsive repairs that keep equipment efficient, hygienic and dependable — and give you a record of its condition.',
    hero: IMG.technician,
    heroAlt: 'Technician checking refrigerant pressures on an outdoor air-conditioning unit',
    scopeTitle: 'Maintenance services',
    residential: [
      { title: 'Air-conditioning servicing', body: 'Filter, coil and drain cleaning, with checks on operation and performance.' },
      { title: 'Seasonal check-ups', body: 'A visit before heavy-use periods so the system is ready when it is needed.' },
      { title: 'Repairs', body: 'Faults found during servicing explained and quoted before any further work.' },
    ],
    commercial: [
      { title: 'Planned preventive maintenance', body: 'Schedules matched to equipment type, age and usage, agreed in advance.' },
      { title: 'Service records', body: 'A written record of each visit: what was checked, what was found and what is recommended.' },
      { title: 'Responsive repairs', body: 'Fault attendance for HVAC and refrigeration equipment under maintenance.' },
      { title: 'Condition reporting', body: 'Findings that help facilities teams plan replacements and budgets.' },
    ],
    visitTitle: 'Every visit leaves a record.',
    visit: ['Agreed schedule and scope of checks', 'Cleaning, inspection and performance checks', 'Findings explained, repairs quoted separately', 'Service record for your files'],
    second: IMG.maintenance,
    secondAlt: 'Technician cleaning an indoor unit filter',
    faq: [3, 1, 4],
    ctaTitle: 'Plan your maintenance.',
  },
}

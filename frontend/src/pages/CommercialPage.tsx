import React from 'react'
import { SiteShell, PageHero, ScopeList, CtaBand } from '../shared/components/Sections'
import { Container, Heading, Photo, Marker, TextLink } from '../shared/components/Primitives'
import { ProcessTimeline } from '../shared/components/ProcessTimeline'
import { IMG, type Navigate } from '../shared/site'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Commercial(props: Props) {
  const { headline, onNavigate = () => {} } = { ...args, ...props }
  return (
    <SiteShell current="commercial" onNavigate={onNavigate}>
      <PageHero
        dark
        crumb="Commercial"
        title={headline}
        lede="HVAC, refrigeration and maintenance for business owners, procurement teams and facilities managers — scoped from a technical assessment and planned around how your site operates."
        onNavigate={onNavigate}
      />
      <section className="bg-graphite pb-24 sm:pb-32">
        <Container className="grid gap-4 sm:grid-cols-12">
          <Photo src={IMG.commercialPlant} alt="Rooftop HVAC plant with condenser units and ductwork" ratio="aspect-[4/5]" className="sm:col-span-5" />
          <Photo src={IMG.plantRoom} alt="Mechanical plant room with air handling unit and insulated pipework" ratio="aspect-[4/5]" className="sm:col-span-4 sm:mt-24" />
          <div className="flex flex-col justify-end sm:col-span-3">
            <TechDiagram />
          </div>
        </Container>
      </section>

      <Container className="py-24 sm:py-32">
        <Marker n="01" label="Capabilities" />
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Heading size="lg">Systems your operation depends on.</Heading>
            <p className="mt-6 max-w-sm font-sans text-base leading-relaxed text-ink-soft">
              We work to a written scope, document what we find, and give facilities teams the information they need to plan.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ScopeList
              items={[
                { title: 'Commercial HVAC', body: 'Air conditioning and ventilation for offices, retail and hospitality — selection, installation, commissioning and fault repair.' },
                { title: 'Refrigeration infrastructure', body: 'Cold rooms, display cabinets, chillers and associated plant, where temperature stability is critical to stock and compliance.' },
                { title: 'Equipment performance', body: 'Diagnostics and adjustments that restore capacity, reduce unnecessary energy use and address recurring faults at the cause.' },
                { title: 'Maintenance planning', body: 'Planned preventive maintenance schedules matched to equipment type and usage, with service records for each visit.' },
                { title: 'Technical assessments', body: 'Site surveys of existing systems with written findings and recommended options before any commitment.' },
                { title: 'Project enquiries', body: 'Fit-outs, replacements and upgrades scoped with your project team, including access and working-hours constraints.' },
              ]}
            />
          </div>
        </div>
      </Container>

      <section className="border-t border-hairline">
        <Container className="py-24 sm:py-32">
          <Marker n="02" label="How engagements run" />
          <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Heading size="lg" className="max-w-2xl">From assessment to maintained performance.</Heading>
            <TextLink onClick={() => onNavigate('process')}>Our process in detail</TextLink>
          </div>
          <div className="mt-16">
            <ProcessTimeline />
          </div>
        </Container>
      </section>

      <CtaBand
        onNavigate={(p) => onNavigate(p, { customer: 'commercial' })}
        title="Arrange a technical assessment."
        body="Share the site, the systems involved and your operational constraints. We will propose a sensible next step."
        cta="Start a Commercial Enquiry"
      />
    </SiteShell>
  )
}

export const args = {
  headline: 'Better environments for better operations.',
}

export const argTypes = {
  headline: { control: 'text' },
}

/** Minimal technical diagram: a schematic refrigeration cycle, drawn as brand line-work. */
function TechDiagram() {
  return (
    <figure className="border-t border-white/15 pt-6 text-stone">
      <svg viewBox="0 0 200 160" className="w-full" role="img" aria-label="Schematic of a vapour-compression cycle: compressor, condenser, expansion valve, evaporator">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <rect x="20" y="20" width="160" height="120" />
          <rect x="80" y="10" width="40" height="20" fill="#22282b" />
          <rect x="80" y="130" width="40" height="20" fill="#22282b" />
          <circle cx="20" cy="80" r="10" fill="#22282b" />
          <path d="M175 75 l5 5 l5 -5 M175 85 l5 -5 l5 5" />
        </g>
        <g fill="currentColor" fontFamily="Inter, sans-serif" fontSize="7">
          <text x="100" y="23" textAnchor="middle">COND.</text>
          <text x="100" y="143" textAnchor="middle">EVAP.</text>
          <text x="36" y="83">COMP.</text>
          <text x="148" y="83">TXV</text>
        </g>
      </svg>
      <figcaption className="mt-4 font-sans text-xs leading-relaxed text-stone">
        Fig. 1 — The refrigeration cycle we diagnose, service and maintain.
      </figcaption>
    </figure>
  )
}

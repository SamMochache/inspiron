import React from 'react'
import { SiteShell, PageHero, ScopeList, CtaBand } from '../shared/components/Sections'
import { Container, Heading, Photo, Marker, TextLink, Reveal } from '../shared/components/Primitives'
import { Faq, FAQ } from '../shared/components/Faq'
import { IMG, type Navigate } from '../shared/site'

type Props = { headline?: string; onNavigate?: Navigate }

export default function Residential(props: Props) {
  const { headline = 'Comfort, carefully considered.', onNavigate = () => {} } = { ...(typeof args === 'undefined' ? {} : args), ...props }
  return (
    <SiteShell current="residential" onNavigate={onNavigate}>
      <PageHero
        crumb="Residential"
        title={headline}
        lede="Air conditioning, refrigeration and servicing for homeowners — chosen for the room, installed with care and maintained so it stays quiet, efficient and dependable."
        image={IMG.residential}
        imageAlt="Living room with a discreet wall-mounted air-conditioning unit and garden doors"
        onNavigate={onNavigate}
      />

      <Container className="py-24 sm:py-32">
        <Marker n="01" label="For your home" />
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Heading size="lg">What we help homeowners with.</Heading>
            <p className="mt-6 max-w-sm font-sans text-base leading-relaxed text-ink-soft">
              Every home is different: room sizes, sun exposure, where an outdoor unit can sit, how quiet a bedroom needs to be. We start there.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ScopeList
              items={[
                { title: 'Home air conditioning', body: 'Advice on the right type and capacity for each room, discreet placement of indoor and outdoor units, and a neat, tested installation.' },
                { title: 'Repairs and fault-finding', body: 'Not cooling, leaking, noisy or showing an error code — we diagnose the cause before recommending a repair or replacement.' },
                { title: 'Domestic refrigeration', body: 'Assessment and repair of household refrigeration equipment where a technical fault is suspected.' },
                { title: 'Servicing and cleaning', body: 'Filter and coil cleaning, drainage checks and performance checks that keep units hygienic and running efficiently.' },
                { title: 'Enquiries and quotations', body: 'A clear written scope and quotation before work begins, so you know exactly what is included.' },
              ]}
            />
          </div>
        </div>
      </Container>

      <section className="bg-limestone">
        <Container className="grid gap-12 py-24 sm:py-32 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Photo src={IMG.maintenance} alt="Technician cleaning the filter of an indoor air-conditioning unit in a home" ratio="aspect-[4/3]" />
          </div>
          <Reveal className="lg:col-span-5 lg:col-start-8">
            <Marker n="02" label="Considerate work" />
            <Heading size="md" className="mt-8">Respect for the home is part of the specification.</Heading>
            <ul className="mt-8 space-y-4 font-sans text-[15px] leading-relaxed text-ink-soft">
              <li className="border-t border-hairline pt-4">Appointments agreed in advance and kept.</li>
              <li className="border-t border-hairline pt-4">Floors and furnishings protected; work areas left clean.</li>
              <li className="border-t border-hairline pt-4">The system demonstrated and explained before we leave.</li>
            </ul>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
              <TextLink onClick={() => onNavigate('hvac', { customer: 'residential' })}>Air conditioning</TextLink>
              <TextLink onClick={() => onNavigate('maintenance', { customer: 'residential' })}>Servicing</TextLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <Container className="py-24 sm:py-32">
        <Marker n="03" label="Homeowner questions" />
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <Heading size="lg" className="lg:col-span-4">Before you enquire.</Heading>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq items={[FAQ[1], FAQ[3], FAQ[4]]} />
          </div>
        </div>
      </Container>

      <CtaBand
        onNavigate={(p) => onNavigate(p, { customer: 'residential' })}
        title="Planning cooling for your home?"
        body="Tell us about the rooms, the existing equipment and what you would like to change."
        cta="Request a Home Quotation"
      />
    </SiteShell>
  )
}

export const args = {
  headline: 'Comfort, designed around your home.',
}

export const argTypes = {
  headline: { control: 'text' },
}

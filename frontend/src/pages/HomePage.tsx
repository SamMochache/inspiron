import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SiteShell, CtaBand } from '../shared/components/Sections'
import { Container, Heading, Button, TextLink, Photo, Marker, Reveal, DemoTag } from '../shared/components/Primitives'
import { ProcessTimeline } from '../shared/components/ProcessTimeline'
import { Faq } from '../shared/components/Faq'
import { DEMO_PROJECTS } from '../shared/projects'
import { IMG, type Navigate } from '../shared/site'

type Props = { heroLayout?: string; onNavigate?: Navigate }

export default function Home(props: Props) {
  const { heroLayout, onNavigate = () => {} } = { ...(typeof args === 'undefined' ? {} : args), ...props }
  const [activeProject, setActiveProject] = useState(0)
  const project = DEMO_PROJECTS[activeProject]

  return (
    <SiteShell current="home" onNavigate={onNavigate}>
      {/* 01 — HERO */}
      <section aria-labelledby="hero-title">
        <Container className="pb-10 pt-12 sm:pt-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <h1 id="hero-title" className="font-display text-[42px] font-light leading-[1.02] tracking-[-0.035em] text-balance sm:text-7xl lg:col-span-8 lg:text-[92px]">
              Comfort is not an accident.
              <span className="block text-mineral">It is engineered.</span>
            </h1>
            <div className="lg:col-span-4 lg:pb-3">
              <p className="max-w-sm font-sans text-base leading-relaxed text-ink-soft sm:text-lg">
                Home appliance sales and repairs, alongside HVAC, refrigeration and technical maintenance for homes and businesses.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                <Button onClick={() => onNavigate('contact')}>Discuss Your Project</Button>
                <TextLink onClick={() => onNavigate('services')}>Explore Our Services</TextLink>
              </div>
            </div>
          </div>
        </Container>
        <Container>
          <div className="relative">
            <Photo
              src={IMG.hero}
              alt="Limestone-clad commercial building with rooftop ventilation louvres"
              ratio={heroLayout === 'panoramic' ? 'aspect-[4/3] sm:aspect-[21/9]' : 'aspect-[4/3] sm:aspect-[16/9]'}
            />
            <dl className="absolute bottom-0 right-0 hidden grid-cols-3 bg-porcelain md:grid">
              {[
                ['Heating & cooling', 'HVAC'],
                ['Cold-chain & storage', 'Refrigeration'],
                ['Planned & reactive', 'Maintenance'],
              ].map(([d, t]) => (
                <div key={t} className="border-l border-hairline px-6 py-5 first:border-l-0">
                  <dt className="font-sans text-xs text-mineral">{d}</dt>
                  <dd className="mt-1 font-display text-base font-medium">{t}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* 02 — HOME APPLIANCES */}
      <section aria-labelledby="appliances-title" className="border-y border-hairline bg-limestone">
        <Container className="py-20 sm:py-28">
          <Marker n="02" label="Home appliances" />
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Heading size="lg" className="max-w-3xl">
                <span id="appliances-title">Everyday essentials. Carefully chosen.</span>
              </Heading>
              <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-ink-soft">
                From keeping food fresh to making daily routines easier, explore household appliance options and get practical help when something stops working. Refrigerators and freezers are part of our confirmed appliance focus.
              </p>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="font-sans text-xs uppercase tracking-[0.16em] text-mineral">Sales & technical support</p>
              <ul className="mt-4 border-t border-hairline">
                {[
                  ['Explore appliance options', 'Ask us what is currently available.'],
                  ['Arrange a repair enquiry', 'Describe the fault and the appliance that needs attention.'],
                  ['Refrigerators & freezers', 'Ask about domestic cooling appliances and support.'],
                ].map(([title, body]) => (
                  <li key={title} className="border-b border-hairline py-4">
                    <h3 className="font-display text-lg">{title}</h3>
                    <p className="mt-1 font-sans text-sm leading-relaxed text-ink-soft">{body}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Button onClick={() => onNavigate('contact')}>Enquire about an appliance</Button>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
            <article className="group lg:col-span-6">
              <div className="overflow-hidden bg-porcelain">
                <Photo
                  src="https://images.unsplash.com/photo-1722942431679-72fc53fe9707?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=1600"
                  alt="White refrigerator freezer in a bright contemporary kitchen"
                  ratio="aspect-[5/4] sm:aspect-[4/3]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-light tracking-tight">Refrigerators & freezers</h3>
                <span className="font-sans text-xs text-mineral">Core category</span>
              </div>
            </article>
            <div className="grid gap-4 sm:grid-rows-2 lg:col-span-6">
              <article className="grid gap-4 sm:grid-cols-2 sm:items-center">
                <Photo
                  src="https://images.unsplash.com/photo-1755657722450-26f64fbcddbd?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=1200"
                  alt="Modern laundry room with washing machines"
                  ratio="aspect-[5/4] sm:aspect-[4/3]"
                />
                <div className="sm:py-4">
                  <p className="font-sans text-xs uppercase tracking-[0.16em] text-mineral">Illustrative category</p>
                  <h3 className="mt-2 font-display text-2xl font-light tracking-tight">Laundry appliances</h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-ink-soft">A visual example of the wider household appliance range. Confirm availability with our team.</p>
                </div>
              </article>
              <article className="grid gap-4 border-t border-hairline pt-4 sm:grid-cols-2 sm:items-center">
                <Photo
                  src="https://images.unsplash.com/photo-1722942434357-b879453eabcb?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=1200"
                  alt="Contemporary kitchen with refrigerator and cooking appliances"
                  ratio="aspect-[5/4] sm:aspect-[4/3]"
                />
                <div className="sm:py-4">
                  <p className="font-sans text-xs uppercase tracking-[0.16em] text-mineral">Illustrative category</p>
                  <h3 className="mt-2 font-display text-2xl font-light tracking-tight">Kitchen appliances</h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-ink-soft">Representative imagery only; ask us which products and services are currently offered.</p>
                </div>
              </article>
            </div>
          </div>
          <p className="mt-6 font-sans text-xs leading-relaxed text-mineral">
            Product photographs are illustrative and do not represent confirmed stock, models, brands or pricing.
          </p>
        </Container>
      </section>

      {/* 03 — PATHWAYS */}
      <section aria-label="Customer pathways" className="pt-24 sm:pt-32">
        <Container>
          <Marker n="03" label="Two ways in" />
        </Container>
        <div className="mt-10 grid lg:grid-cols-2">
          <Pathway
            tone="light"
            label="Residential"
            title="Comfort, designed around your home."
            body="Quiet, well-placed air conditioning, reliable domestic refrigeration and servicing that keeps systems efficient — planned around the way you live."
            services={['Home air conditioning', 'Domestic refrigeration', 'Servicing & repairs']}
            image={IMG.residential}
            alt="Calm living room with a discreet wall-mounted air-conditioning unit"
            cta="Explore Residential Solutions"
            onClick={() => onNavigate('residential')}
          />
          <Pathway
            tone="dark"
            label="Commercial"
            title="Better environments for better operations."
            body="HVAC and refrigeration for offices, retail, hospitality and commercial property — with technical assessments and maintenance planned around operational continuity."
            services={['Commercial HVAC', 'Refrigeration infrastructure', 'Planned maintenance']}
            image={IMG.commercialPlant}
            alt="Rooftop HVAC plant with condenser units and ductwork"
            cta="Explore Commercial Solutions"
            onClick={() => onNavigate('commercial')}
          />
        </div>
      </section>

      {/* 03 — INTRODUCTION */}
      <section aria-labelledby="intro-title">
        <Container className="py-24 sm:py-32">
          <Marker n="04" label="The company" />
          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <Heading size="lg" className="max-w-3xl">
                <span id="intro-title">Engineering Environments. Elevating Comfort.</span>
              </Heading>
            </Reveal>
            <div className="space-y-5 font-sans text-base leading-relaxed text-ink-soft lg:col-span-4 lg:col-start-9">
              <p>
                Empowered Technologies Limited delivers heating, ventilation, air-conditioning and refrigeration services, together with the technical maintenance that keeps equipment performing.
              </p>
              <p>
                Our work starts with understanding the system and the people who depend on it — then recommending, installing and maintaining equipment with care, clear communication and respect for the space.
              </p>
              <div className="pt-3">
                <TextLink onClick={() => onNavigate('about')}>About the company</TextLink>
              </div>
            </div>
          </div>
          <div className="mt-16 grid gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-5">
            {[
              ['Technical understanding', 'Diagnosis grounded in how systems actually work.'],
              ['Professional delivery', 'Agreed scopes, tidy sites, clear handover.'],
              ['Equipment performance', 'Set up and maintained to run as intended.'],
              ['Customer requirements', 'Solutions sized to the space and its use.'],
              ['Dependable maintenance', 'Care that continues after installation.'],
            ].map(([t, d]) => (
              <div key={t} className="bg-porcelain py-6 pr-6 sm:px-6 sm:first:pl-0">
                <p className="font-display text-base font-medium">{t}</p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-mineral">{d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 04 — SERVICES */}
      <section aria-labelledby="services-title" className="bg-limestone">
        <Container className="py-24 sm:py-32">
          <Marker n="05" label="Services" />
          <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Heading size="lg" className="max-w-2xl">
              <span id="services-title">Technical Solutions. Thoughtfully Delivered.</span>
            </Heading>
            <TextLink onClick={() => onNavigate('services')}>All services</TextLink>
          </div>
          <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
            {[
              {
                t: 'HVAC Solutions',
                d: 'Air conditioning, heating and ventilation — selected, installed and commissioned for comfort, air quality and efficient running.',
                img: IMG.ductwork,
                alt: 'Circular ventilation ductwork running along a concrete office ceiling',
                page: 'hvac' as const,
              },
              {
                t: 'Refrigeration Solutions',
                d: 'Commercial and domestic refrigeration: installation, fault-finding and repair, with temperature reliability treated as critical.',
                img: IMG.refrigeration,
                alt: 'Commercial refrigeration compressor rack with copper pipework',
                page: 'refrigeration' as const,
              },
              {
                t: 'Technical Maintenance',
                d: 'Planned servicing and responsive repairs that protect performance, extend equipment life and reduce unexpected downtime.',
                img: IMG.maintenance,
                alt: 'Technician cleaning the filter of an indoor air-conditioning unit',
                page: 'maintenance' as const,
              },
            ].map((s, i) => (
              <article key={s.t} className="group flex flex-col">
                <button type="button" onClick={() => onNavigate(s.page)} aria-label={`${s.t} — view service`} className="block overflow-hidden">
                  <div className="transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                    <Photo src={s.img} alt={s.alt} ratio="aspect-[4/3]" />
                  </div>
                </button>
                <span className="mt-6 font-display text-xs tabular-nums text-mineral">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 font-display text-2xl font-light tracking-tight">{s.t}</h3>
                <p className="mt-3 flex-1 font-sans text-[15px] leading-relaxed text-ink-soft">{s.d}</p>
                <div className="mt-6">
                  <TextLink onClick={() => onNavigate(s.page)}>View service</TextLink>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 05 — PRINCIPLES */}
      <section aria-labelledby="why-title">
        <Container className="py-24 sm:py-32">
          <Marker n="06" label="Why Empowered Technologies" />
          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <Heading size="lg" className="lg:col-span-5">
              <span id="why-title">Four principles behind every job.</span>
            </Heading>
            <dl className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
              {[
                ['Technical Precision', 'Correct diagnosis, correct sizing and correct installation practice. We would rather measure twice than return to fix it.'],
                ['Dependable Service', 'Clear appointments, honest communication and work completed to the scope that was agreed.'],
                ['Performance and Efficiency', 'Equipment configured and maintained to deliver the comfort or temperature it was designed for, without wasted energy.'],
                ['Customer Commitment', 'Recommendations made for your space and your priorities — explained plainly, so you can decide with confidence.'],
              ].map(([t, d], i) => (
                <div key={t} className="border-t border-hairline py-7">
                  <dt className="flex items-baseline gap-4">
                    <span className="font-display text-xs tabular-nums text-mineral">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-display text-xl font-normal tracking-tight">{t}</span>
                  </dt>
                  <dd className="mt-3 pl-8 font-sans text-[15px] leading-relaxed text-ink-soft">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* 06 — PORTFOLIO */}
      <section aria-labelledby="work-title" className="bg-graphite text-ivory">
        <Container className="py-24 sm:py-32">
          <Marker n="07" label="Projects" tone="light" />
          <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Heading size="lg" className="max-w-2xl">
              <span id="work-title">Our Work. Our Approach to Engineering.</span>
            </Heading>
            <span className="inline-flex w-fit items-center border border-dashed border-stone/60 px-2 py-0.5 font-sans text-[11px] font-medium text-stone">
              Demonstration content — verified projects to follow
            </span>
          </div>
          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <div className="relative lg:col-span-7">
              <div className="relative aspect-[4/3] overflow-hidden bg-graphite-2">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={project.id}
                    src={project.image}
                    alt={`${project.title} — illustrative image`}
                    className="absolute inset-0 h-full w-full object-cover saturate-[0.82]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                  />
                </AnimatePresence>
              </div>
            </div>
            <ul className="lg:col-span-5">
              {DEMO_PROJECTS.map((p, i) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveProject(i)}
                    onFocus={() => setActiveProject(i)}
                    onClick={() => onNavigate('projects')}
                    aria-current={i === activeProject}
                    className={`grid w-full grid-cols-[2.5rem_1fr] gap-x-2 border-t border-white/12 py-5 text-left transition-colors duration-150 ease-out ${i === activeProject ? 'text-ivory' : 'text-ivory/55 hover:text-ivory'}`}
                  >
                    <span className="font-display text-xs tabular-nums text-stone pt-1.5">{String(i + 1).padStart(2, '0')}</span>
                    <span>
                      <span className="block font-sans text-xs text-stone">{p.category}</span>
                      <span className="mt-1 block font-display text-xl font-light tracking-tight">{p.title}</span>
                    </span>
                  </button>
                </li>
              ))}
              <li className="border-t border-white/12 pt-6">
                <TextLink tone="light" onClick={() => onNavigate('projects')}>View the portfolio</TextLink>
              </li>
            </ul>
          </div>
        </Container>
      </section>

      {/* 07 — PROCESS */}
      <section aria-labelledby="process-title">
        <Container className="py-24 sm:py-32">
          <Marker n="08" label="Process" />
          <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Heading size="lg" className="max-w-2xl">
              <span id="process-title">A clear path from first call to long-term care.</span>
            </Heading>
            <TextLink onClick={() => onNavigate('process')}>How we work</TextLink>
          </div>
          <div className="mt-16">
            <ProcessTimeline />
          </div>
        </Container>
      </section>

      {/* 08 — APPLICATIONS */}
      <section aria-labelledby="apps-title" className="border-t border-hairline">
        <Container className="py-24 sm:py-32">
          <Marker n="09" label="Applications" />
          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Heading size="lg">
                <span id="apps-title">Environments we are equipped to serve.</span>
              </Heading>
              <p className="mt-6 max-w-sm font-sans text-sm leading-relaxed text-mineral">
                Typical settings for HVAC and refrigeration work. These describe applications, not a list of clients.
              </p>
              <Photo src={IMG.hospitality} alt="Hotel lobby with linear ceiling air diffusers" ratio="aspect-[4/3]" className="mt-10 hidden lg:block" />
            </div>
            <ul className="lg:col-span-6 lg:col-start-7">
              {[
                ['Homes', 'Residential', 'Living spaces, bedrooms, home offices and kitchens.'],
                ['Offices', 'Commercial', 'Workspaces, meeting rooms and server or comms rooms.'],
                ['Retail spaces', 'Commercial', 'Shop floors, display refrigeration and stock rooms.'],
                ['Hospitality', 'Commercial', 'Hotels, restaurants, bars and commercial kitchens.'],
                ['Commercial properties', 'Commercial', 'Multi-tenant buildings and shared plant.'],
                ['Industrial facilities', 'Commercial', 'Process cooling, cold storage and ventilation.'],
              ].map(([t, c, d]) => (
                <li key={t} className="grid gap-1 border-t border-hairline py-5 last:border-b sm:grid-cols-[1fr_7rem] sm:gap-x-6">
                  <span className="font-display text-2xl font-light tracking-tight">{t}</span>
                  <span className="font-sans text-xs text-mineral sm:row-span-2 sm:pt-2 sm:text-right">{c}</span>
                  <span className="font-sans text-sm text-ink-soft">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 09 — FAQ */}
      <section aria-labelledby="faq-title" className="border-t border-hairline">
        <Container className="py-24 sm:py-32">
          <Marker n="10" label="Questions" />
          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Heading size="lg">
                <span id="faq-title">Frequently asked.</span>
              </Heading>
              <p className="mt-6 max-w-xs font-sans text-sm leading-relaxed text-mineral">Something not covered here? Send us a short description and we will respond.</p>
              <div className="mt-6">
                <TextLink onClick={() => onNavigate('contact')}>Ask a question</TextLink>
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <Faq />
            </div>
          </div>
        </Container>
      </section>

      {/* 10 — CTA */}
      <CtaBand onNavigate={onNavigate} n="11" />
    </SiteShell>
  )
}

export const args = {
  heroLayout: 'panoramic',
}

export const argTypes = {
  heroLayout: { control: 'radio', options: ['panoramic', 'standard'] },
}

function Pathway({
  tone,
  label,
  title,
  body,
  services,
  image,
  alt,
  cta,
  onClick,
}: {
  tone: 'light' | 'dark'
  label: string
  title: string
  body: string
  services: string[]
  image: string
  alt: string
  cta: string
  onClick: () => void
}) {
  const dark = tone === 'dark'
  return (
    <article className={`flex flex-col ${dark ? 'bg-graphite text-ivory' : 'bg-limestone text-graphite'}`}>
      <Photo src={image} alt={alt} ratio="aspect-[4/3] sm:aspect-[16/10]" />
      <div className="flex flex-1 flex-col px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <p className={`font-sans text-xs ${dark ? 'text-stone' : 'text-mineral'}`}>{label}</p>
        <h3 className="mt-3 max-w-md font-display text-3xl font-light leading-tight tracking-tight sm:text-4xl">{title}</h3>
        <p className={`mt-5 max-w-md font-sans text-[15px] leading-relaxed ${dark ? 'text-ivory/75' : 'text-ink-soft'}`}>{body}</p>
        <ul className={`mt-8 flex-1 border-t ${dark ? 'border-white/12' : 'border-hairline'}`}>
          {services.map((s) => (
            <li key={s} className={`border-b py-3 font-sans text-sm ${dark ? 'border-white/12 text-ivory/85' : 'border-hairline text-ink-soft'}`}>{s}</li>
          ))}
        </ul>
        <div className="mt-10">
          <Button tone={dark ? 'light' : 'dark'} onClick={onClick}>{cta}</Button>
        </div>
      </div>
    </article>
  )
}

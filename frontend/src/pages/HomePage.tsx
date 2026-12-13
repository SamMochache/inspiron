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
  const [activeCycleStep, setActiveCycleStep] = useState(0)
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

      {/* 02 — BRAND STATEMENT */}
      <section aria-label="Empowered Technologies brand statement" className="relative isolate overflow-hidden bg-[#0B2D5B] text-white">
        <div className="absolute inset-0 -z-20">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=85"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-35"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061A35] via-[#0B2D5B]/95 to-[#0B2D5B]/45" />
        <Container className="py-20 sm:py-28 lg:py-32">
          <div className="max-w-5xl">
            <div className="flex items-center gap-4">
              <span className="h-px w-12 bg-[#F7931E]" />
              <span className="font-sans text-xs uppercase tracking-[0.24em] text-white/75">Empowered Technologies</span>
            </div>
            <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-center">
              <div className="font-display text-[5.5rem] font-semibold leading-none tracking-[-0.08em] text-white sm:text-[8rem] lg:text-[10rem]">ET</div>
              <div className="hidden h-28 w-px bg-white/45 lg:block" />
              <div className="max-w-3xl">
                <h2 className="font-display text-4xl font-semibold uppercase leading-[0.98] tracking-[0.035em] sm:text-6xl lg:text-7xl">Empowered<br />Technologies</h2>
                <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-sm font-semibold uppercase tracking-[0.18em] text-white/90 sm:text-base">
                  <span>HVAC</span><span className="text-[#F7931E]">•</span>
                  <span>Refrigeration</span><span className="text-[#F7931E]">•</span>
                  <span>Maintenance</span>
                </p>
              </div>
            </div>
            <p className="mt-10 max-w-2xl font-sans text-lg italic leading-relaxed text-white/85 sm:text-xl">
              Engineering better comfort. Building a more efficient tomorrow.
            </p>
            <p className="mt-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Comfort <span className="px-2 text-[#F7931E]">·</span> Efficiency <span className="px-2 text-[#F7931E]">·</span> Reliability
            </p>
          </div>
        </Container>
        <div className="h-2 bg-gradient-to-r from-[#007BFF] via-[#0B2D5B] to-[#F7931E]" />
      </section>

      {/* 03 — HOME APPLIANCES */}
      <section aria-labelledby="appliances-title" className="bg-[#F5F7FA]">
        <Container className="py-20 sm:py-28">
          <Marker n="03" label="Home appliances" />
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#007BFF]">For the everyday home</p>
              <Heading size="lg" className="mt-4 max-w-4xl">
                <span id="appliances-title">The appliances that make a house work.</span>
              </Heading>
              <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-ink-soft sm:text-lg">
                Explore household appliances and get dependable help when something needs attention. From refrigeration to laundry and kitchen essentials, talk to our team about what you need.
              </p>
            </div>
            <div className="lg:col-span-3 lg:col-start-10">
              <Button onClick={() => onNavigate('contact')}>Shop or enquire</Button>
              <p className="mt-4 font-sans text-sm leading-relaxed text-mineral">Ask about current availability, product options and repair support.</p>
            </div>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <article className="group">
              <div className="relative overflow-hidden bg-white">
                <Photo
                  src="https://www.lg.com/content/dam/channel/wcms/ca_en/d2c-content/hs/refrigerator/ca-en-ref27-frenchdoor-lf25s6330s/gallery/2010x1334/lg-refrigerator-LF25S6330S-add-2-2010.jpg/jcr%3Acontent/renditions/thum-1600x1062.jpeg"
                  alt="Modern stainless steel French-door refrigerator in a contemporary kitchen"
                  ratio="aspect-[4/3]"
                  className="transition-transform duration-500 group-hover:scale-[1.025]"
                />
                <span className="absolute bottom-4 left-4 bg-[#0B2D5B] px-3 py-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white">Cooling & storage</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium tracking-tight">Refrigerators & freezers</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-ink-soft">Keep food and essentials properly stored with domestic cooling solutions and repair support.</p>
            </article>
            <article className="group">
              <div className="relative overflow-hidden bg-white">
                <Photo
                  src="https://cdn.mediamart.vn/images/uploads/news/202602/may-giat-say-long-ngang-coex-inverter-10-361_i21639.webp"
                  alt="Sleek silver front-loading washing machine in a clean modern laundry room"
                  ratio="aspect-[4/3]"
                  className="transition-transform duration-500 group-hover:scale-[1.025]"
                />
                <span className="absolute bottom-4 left-4 bg-[#0B2D5B] px-3 py-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white">Laundry care</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium tracking-tight">Washing machines</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-ink-soft">Explore laundry appliance options and get help with faults, servicing and repairs.</p>
            </article>
            <article className="group">
              <div className="relative overflow-hidden bg-white">
                <Photo
                  src="https://cdn.marinokitchen.com/uploads/2025/09/Hisense-90cm-Freestanding-Gas-Cooker-%E2%80%93-Stainless-Steel-Electric-Ignition-4-Burner-Kitchen-Range-MarinoKitchenDubai-1.webp"
                  alt="Stainless steel freestanding cooker in a modern fitted kitchen"
                  ratio="aspect-[4/3]"
                  className="transition-transform duration-500 group-hover:scale-[1.025]"
                />
                <span className="absolute bottom-4 left-4 bg-[#0B2D5B] px-3 py-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white">Kitchen essentials</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium tracking-tight">Cookers & kitchen appliances</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-ink-soft">Ask about the household appliances that fit your kitchen and everyday needs.</p>
            </article>
          </div>

          <div className="mt-16 grid overflow-hidden bg-[#0B2D5B] text-white lg:grid-cols-2">
            <div className="flex flex-col justify-center px-7 py-10 sm:px-10 lg:px-14 lg:py-14">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#F7931E]">When something stops working</p>
              <h3 className="mt-4 max-w-xl font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">Appliance repairs you can talk to a real technician about.</h3>
              <p className="mt-5 max-w-lg font-sans text-sm leading-relaxed text-white/75 sm:text-base">Tell us what appliance you have, what has gone wrong and what you have noticed. We’ll help you make an enquiry for the right next step.</p>
              <div className="mt-8">
                <Button tone="light" onClick={() => onNavigate('contact')}>Request repair support</Button>
              </div>
            </div>
            <Photo
              src={IMG.technician}
              alt="Technician carrying out careful appliance and equipment maintenance"
              ratio="aspect-[4/3] lg:aspect-auto"
              className="h-full min-h-[280px]"
            />
          </div>
          <p className="mt-6 font-sans text-xs leading-relaxed text-mineral">
            Product images show examples of appliance types. Contact us to confirm current stock, brands, models and service availability.
          </p>
        </Container>
      </section>

      {/* 04 — COMMERCIAL ICE MAKER */}
      <section aria-labelledby="ice-maker-title" className="border-t border-hairline">
        <Container className="py-20 sm:py-28">
          <Marker n="04" label="Commercial ice maker solutions" />
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#007BFF]">For hospitality & food service</p>
              <Heading size="lg" className="mt-4 max-w-xl">
                <span id="ice-maker-title">Reliable ice. Anytime. For your business.</span>
              </Heading>
              <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-ink-soft">
                Commercial ice-making solutions for businesses that depend on a consistent supply of ice. Explore the equipment and speak with our team about the right setup for your operation.
              </p>
              <ul className="mt-8 space-y-3 border-t border-hairline pt-6 font-sans text-sm text-ink-soft">
                {[
                  'High-capacity ice production',
                  'Durable stainless-steel construction',
                  'Efficient cooling and ice storage',
                  'Automatic operation for everyday use',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F7931E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button onClick={() => onNavigate('contact')}>Enquire about ice makers</Button>
                <TextLink onClick={() => onNavigate('contact')}>Discuss your requirements</TextLink>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-5 lg:col-span-7">
              <div className="overflow-hidden bg-limestone sm:col-span-3">
                <Photo
                  src="https://multimedia.bbycastatic.ca/multimedia/products/1500x1500/193/19329/19329929.jpeg"
                  alt="Commercial stainless-steel ice maker with an open ice storage bin"
                  ratio="aspect-[4/5] sm:aspect-[4/5]"
                />
              </div>
              <div className="flex flex-col gap-4 sm:col-span-2">
                <Photo
                  src="https://ggm.bynder.com/asset/c7590c35-a21d-49fb-85ff-6131da425fc3/JPG/EKW450FVB175FN_detail_inuse.jpg"
                  alt="Commercial ice machine in operation with a scoop collecting ice cubes"
                  ratio="aspect-[4/3] sm:aspect-[4/5]"
                />
                <div className="bg-[#0B2D5B] px-5 py-6 text-white">
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#F7931E]">Ideal for</p>
                  <p className="mt-3 font-display text-xl leading-snug">Hotels · Restaurants · Bars · Supermarkets</p>
                  <p className="mt-3 font-sans text-xs leading-relaxed text-white/70">Tell us about your daily demand, available space and preferred ice requirements.</p>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-6 font-sans text-xs leading-relaxed text-mineral">
            Equipment photography is representative. Confirm machine specifications, production capacity, stock and availability with our team.
          </p>
        </Container>
      </section>

      {/* 05 — COOLING EXPLAINED */}
      <section aria-labelledby="cooling-explained-title" className="bg-limestone">
        <Container className="py-20 sm:py-28">
          <Marker n="05" label="Inside the technology" />
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#007BFF]">Cooling, explained</p>
              <Heading size="lg" className="mt-4 max-w-3xl">
                <span id="cooling-explained-title">What happens inside a cooling system?</span>
              </Heading>
              <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-ink-soft">
                Explore the refrigeration cycle and discover how a system moves heat, keeps temperatures low and uses energy to do the job.
              </p>
              <a
                href="https://invideo.io/@sams-worksp-c5222245/empowered-technologies-refrigeration-equipment-showcase/exports/ffa4e130-1cee-4103-b453-5f9b31143f8a"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-3 border-b border-[#0B2D5B]/30 pb-2 font-sans text-sm font-semibold text-[#0B2D5B] transition-colors hover:border-[#007BFF] hover:text-[#007BFF]"
              >
                Watch the 20-second equipment showcase <span aria-hidden="true" className="text-[#F7931E]">↗</span>
              </a>
            </div>
            <div className="lg:col-span-3 lg:col-start-10">
              <p className="font-sans text-sm leading-relaxed text-mineral">Select each stage to follow the refrigerant around the system.</p>
            </div>
          </div>

          <div className="mt-12 overflow-hidden border border-hairline bg-porcelain">
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:p-12">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#007BFF]">01 · The refrigeration cycle</p>
                  <span className="font-sans text-xs text-mineral">A continuous, closed loop</span>
                </div>
                <div className="mt-7 grid grid-cols-2 gap-3">
                  {[
                    { name: 'Compressor', short: '01', note: 'Raises pressure', detail: 'Low-pressure refrigerant vapour enters the compressor. Mechanical work raises its pressure and temperature, pushing it around the circuit.' },
                    { name: 'Condenser', short: '02', note: 'Releases heat', detail: 'The hot, high-pressure refrigerant releases heat to the surrounding air or water and changes from vapour into a liquid.' },
                    { name: 'Expansion valve', short: '03', note: 'Drops pressure', detail: 'The valve meters the refrigerant flow. Its pressure falls sharply, preparing the cold refrigerant mixture to absorb heat.' },
                    { name: 'Evaporator', short: '04', note: 'Absorbs heat', detail: 'The cold refrigerant absorbs heat from the space or product being cooled and boils into vapour, ready to return to the compressor.' },
                  ].map((step, index) => (
                    <button
                      key={step.name}
                      type="button"
                      onClick={() => setActiveCycleStep(index)}
                      aria-pressed={activeCycleStep === index}
                      className={`min-h-32 border p-4 text-left transition-colors sm:p-5 ${activeCycleStep === index ? 'border-[#007BFF] bg-[#0B2D5B] text-white' : 'border-hairline bg-white text-graphite hover:border-[#007BFF]/60'}`}
                    >
                      <span className={`font-sans text-[11px] font-semibold tracking-[0.16em] ${activeCycleStep === index ? 'text-[#F7931E]' : 'text-mineral'}`}>{step.short} / STAGE</span>
                      <span className="mt-3 block font-display text-xl font-medium tracking-tight">{step.name}</span>
                      <span className={`mt-1 block font-sans text-xs ${activeCycleStep === index ? 'text-white/70' : 'text-mineral'}`}>{step.note}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-2 font-sans text-xs text-mineral">
                  <span className="font-semibold uppercase tracking-[0.12em]">Flow</span>
                  <span>Compressor</span><span className="text-[#F7931E]">→</span>
                  <span>Condenser</span><span className="text-[#F7931E]">→</span>
                  <span>Expansion valve</span><span className="text-[#007BFF]">→</span>
                  <span>Evaporator</span><span className="text-[#007BFF]">↺</span>
                </div>
              </div>
              <div className="flex flex-col justify-center border-t border-hairline pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#007BFF]">Stage {String(activeCycleStep + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 font-display text-3xl font-medium tracking-tight">
                  {['Compression', 'Heat rejection', 'Pressure reduction', 'Heat absorption'][activeCycleStep]}
                </h3>
                <p className="mt-5 font-sans text-base leading-relaxed text-ink-soft">
                  {[
                    'Low-pressure refrigerant vapour enters the compressor. Mechanical work raises its pressure and temperature, pushing it around the circuit.',
                    'The hot, high-pressure refrigerant releases heat to the surrounding air or water and changes from vapour into a liquid.',
                    'The valve meters the refrigerant flow. Its pressure falls sharply, preparing the cold refrigerant mixture to absorb heat.',
                    'The cold refrigerant absorbs heat from the space or product being cooled and boils into vapour, ready to return to the compressor.',
                  ][activeCycleStep]}
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <button type="button" onClick={() => setActiveCycleStep((activeCycleStep + 3) % 4)} className="border border-hairline px-4 py-3 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-graphite hover:border-[#007BFF]">Previous</button>
                  <button type="button" onClick={() => setActiveCycleStep((activeCycleStep + 1) % 4)} className="bg-[#0B2D5B] px-4 py-3 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#123D75]">Next stage <span className="ml-2 text-[#F7931E]">→</span></button>
                </div>
              </div>
            </div>
            <div className="grid gap-5 border-t border-hairline bg-[#0B2D5B] p-6 text-white sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#F7931E]">The key idea</p>
                <p className="mt-2 max-w-3xl font-display text-xl leading-snug sm:text-2xl">Cooling systems do not make heat disappear. They move it from one place and release it somewhere else.</p>
              </div>
              <span className="font-sans text-xs uppercase tracking-[0.14em] text-white/65">Heat in · Heat out</span>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <article className="border border-hairline bg-porcelain p-6 sm:p-8">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#007BFF]">02 · Understanding efficiency</p>
              <h3 className="mt-3 font-display text-2xl font-medium tracking-tight">What does COP tell us?</h3>
              <p className="mt-4 font-sans text-sm leading-relaxed text-ink-soft">The coefficient of performance (COP) compares the useful cooling a system delivers with the electrical energy supplied to operate it.</p>
              <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-y border-hairline py-5 text-center">
                <div>
                  <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-mineral">Cooling output</span>
                  <span className="mt-2 block font-display text-xl sm:text-2xl">Useful cooling</span>
                </div>
                <span className="font-display text-2xl text-[#F7931E]">÷</span>
                <div>
                  <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-mineral">Power input</span>
                  <span className="mt-2 block font-display text-xl sm:text-2xl">Energy used</span>
                </div>
              </div>
              <p className="mt-5 font-sans text-sm leading-relaxed text-ink-soft">A higher COP means more cooling output for each unit of energy input under the stated test conditions. Actual performance varies with system design, operating temperatures, load and maintenance.</p>
            </article>
            <article className="flex flex-col justify-between bg-white p-6 sm:p-8">
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#007BFF]">Why it matters</p>
                <h3 className="mt-3 font-display text-2xl font-medium tracking-tight">Good performance is engineered.</h3>
                <p className="mt-4 font-sans text-sm leading-relaxed text-ink-soft">Correct equipment selection, clean heat exchangers, suitable airflow, sound installation and routine maintenance all contribute to dependable cooling performance.</p>
              </div>
              <div className="mt-8 border-t border-hairline pt-5">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-mineral">Explore a system for your space</p>
                <button type="button" onClick={() => onNavigate('contact')} className="mt-3 inline-flex items-center gap-3 font-sans text-sm font-semibold text-[#0B2D5B] hover:text-[#007BFF]">Talk to our team <span className="text-[#F7931E]">→</span></button>
              </div>
            </article>
          </div>
          <p className="mt-5 font-sans text-xs leading-relaxed text-mineral">This is a simplified introduction to a standard vapour-compression cooling cycle. System layouts and performance depend on the equipment and application.</p>
        </Container>
      </section>

      {/* 04 — PATHWAYS */}
      <section aria-label="Customer pathways" className="pt-24 sm:pt-32">
        <Container>
          <Marker n="06" label="Two ways in" />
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
          <Marker n="07" label="The company" />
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
          <Marker n="08" label="Services" />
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
          <Marker n="09" label="Why Empowered Technologies" />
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
          <Marker n="10" label="Projects" tone="light" />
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
          <Marker n="11" label="Process" />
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
          <Marker n="12" label="Applications" />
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
          <Marker n="13" label="Questions" />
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
      <CtaBand onNavigate={onNavigate} n="14" />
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

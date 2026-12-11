import React from 'react'
import { SiteShell, PageHero, CtaBand } from '../shared/components/Sections'
import { Container, Heading, Marker, Photo, DemoTag } from '../shared/components/Primitives'
import { ProcessTimeline, PROCESS } from '../shared/components/ProcessTimeline'
import { DEMO_PROJECTS } from '../shared/projects'
import { COMPANY, IMG, type Navigate } from '../shared/site'

type PageProps = { onNavigate?: Navigate }
const noop: Navigate = () => {}

export function AboutPage({ onNavigate = noop }: PageProps) {
  return (
    <SiteShell current="about" onNavigate={onNavigate}>
      <PageHero crumb="About" title="Engineering environments. Elevating comfort." lede="Empowered Technologies Limited provides heating, ventilation, air-conditioning, refrigeration and technical maintenance services for residential and commercial spaces." image={IMG.technician} imageAlt="Technician inspecting air-conditioning equipment" onNavigate={onNavigate} />
      <Container className="py-20 sm:py-28">
        <Marker n="01" label="Who we are" />
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <Heading size="lg" className="lg:col-span-6">Good technical work begins with understanding the environment.</Heading>
          <div className="space-y-5 font-sans text-base leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">
            <p>Every building and every system has its own requirements. Room use, equipment condition, access, ventilation, temperature and operating hours all shape the right solution.</p>
            <p>Our approach is practical: understand the requirement, assess the system, explain the options and carry out work to an agreed scope. We aim to make technical decisions easier to understand and the work itself considered and orderly.</p>
          </div>
        </div>
      </Container>
      <section className="bg-limestone">
        <Container className="py-20 sm:py-28">
          <Marker n="02" label="What guides the work" />
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Technical clarity', 'Diagnose the issue and explain recommendations in plain language.'],
              ['Considered solutions', 'Match equipment and scope to the space, use and practical constraints.'],
              ['Careful delivery', 'Work to an agreed scope and treat occupied spaces with respect.'],
              ['Ongoing performance', 'Recognise that servicing and maintenance matter after installation.'],
            ].map(([title, body], i) => <article key={title} className="border-t border-hairline pt-5"><span className="font-display text-xs text-mineral">0{i + 1}</span><h2 className="mt-4 font-display text-xl">{title}</h2><p className="mt-3 font-sans text-sm leading-relaxed text-ink-soft">{body}</p></article>)}
          </div>
        </Container>
      </section>
      <Container className="py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Photo src={IMG.commercialPlant} alt="Commercial air-conditioning plant" ratio="aspect-[4/3]" className="lg:col-span-6" />
          <div className="lg:col-span-5 lg:col-start-8"><Marker n="03" label="Our focus" /><Heading size="md" className="mt-8">The right system is the one that works for the people and operations depending on it.</Heading><p className="mt-5 font-sans text-base leading-relaxed text-ink-soft">From a home air-conditioning enquiry to a commercial refrigeration assessment, we take the time to understand what is needed before recommending a course of action.</p></div>
        </div>
      </Container>
      <CtaBand onNavigate={onNavigate} title="Have a space or system to discuss?" body="Tell us what you need and whether the property is residential or commercial." cta="Talk to our team" />
    </SiteShell>
  )
}

export function ProjectsPage({ onNavigate = noop }: PageProps) {
  return (
    <SiteShell current="projects" onNavigate={onNavigate}>
      <PageHero crumb="Projects" title="A portfolio built on real work." lede="Every installation and service engagement deserves a clear record of its requirements, technical scope and outcome. Verified company projects will be published here as approved case studies become available." onNavigate={onNavigate} />
      <Container className="pb-20 sm:pb-28">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4"><Marker n="01" label="Project experience" /><DemoTag>Illustrative layouts — not completed projects</DemoTag></div>
        <div className="grid gap-10 md:grid-cols-2">
          {DEMO_PROJECTS.map((project, i) => (
            <article key={project.id} className="border-t border-hairline pt-5">
              <Photo src={project.image} alt={`Illustrative image for ${project.title}`} ratio="aspect-[16/10]" />
              <div className="mt-6 flex items-center justify-between gap-4"><span className="font-sans text-xs text-mineral">{project.category}</span><span className="font-sans text-[10px] uppercase tracking-wider text-mineral">Example {String(i + 1).padStart(2, '0')}</span></div>
              <h2 className="mt-3 font-display text-2xl font-light tracking-tight sm:text-3xl">{project.title}</h2>
              <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-ink-soft">{project.summary}</p>
              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-hairline pt-4">{project.details.map(([label, value]) => <div key={label}><dt className="font-sans text-xs text-mineral">{label}</dt><dd className="mt-1 font-sans text-sm text-graphite">{value}</dd></div>)}</dl>
            </article>
          ))}
        </div>
        <p className="mt-10 border-l-2 border-mineral pl-4 font-sans text-sm leading-relaxed text-ink-soft">These entries demonstrate the intended case-study format only. They are not representations of work completed by Empowered Technologies Limited. Replace them with approved project photographs, locations, scopes and outcomes before publication as company references.</p>
      </Container>
      <CtaBand onNavigate={onNavigate} title="Discuss a project of your own." body="Share the property type, equipment and outcome you are looking for." cta="Start a project enquiry" />
    </SiteShell>
  )
}

export function ProcessPage({ onNavigate = noop }: PageProps) {
  return (
    <SiteShell current="process" onNavigate={onNavigate}>
      <PageHero crumb="Our process" title="A clear process. No unnecessary guesswork." lede="From the first conversation to continued care, each stage is designed to make the technical scope, decisions and next steps clear." image={IMG.maintenance} imageAlt="Air-conditioning maintenance work" onNavigate={onNavigate} />
      <Container className="py-20 sm:py-28">
        <Marker n="01" label="Four stages" />
        <Heading size="lg" className="mt-8 max-w-3xl">Understand first. Recommend carefully. Deliver to the agreed scope.</Heading>
        <div className="mt-16"><ProcessTimeline /></div>
      </Container>
      <section className="bg-limestone">
        <Container className="py-20 sm:py-28">
          <Marker n="02" label="What to expect" />
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {[
              ['Before work begins', 'We clarify the property, equipment, symptoms or objectives, access requirements and timing. Where needed, a site assessment informs the recommendation.'],
              ['A clear scope', 'The proposed work, inclusions and relevant assumptions should be explained before the customer decides to proceed.'],
              ['During the visit', 'Work is carried out with attention to safe access, the occupied environment and the agreed scope. Any material change should be discussed.'],
              ['At handover', 'The completed work and relevant operating or maintenance points are explained. Follow-up needs can be discussed where appropriate.'],
            ].map(([title, body], i) => <article key={title} className="border-t border-hairline pt-5"><span className="font-display text-xs text-mineral">0{i + 1}</span><h2 className="mt-3 font-display text-2xl font-light">{title}</h2><p className="mt-3 font-sans text-sm leading-relaxed text-ink-soft">{body}</p></article>)}
          </div>
        </Container>
      </section>
      <Container className="py-20 sm:py-28">
        <Marker n="03" label="Prepare for an assessment" />
        <div className="mt-8 grid gap-8 lg:grid-cols-12"><Heading size="lg" className="lg:col-span-5">A little information helps us make the first conversation useful.</Heading><ul className="space-y-4 font-sans text-sm leading-relaxed text-ink-soft lg:col-span-6 lg:col-start-7">{['The property location and whether it is residential or commercial.','The equipment type, make or model if known.','A short description of the issue or intended outcome.','Photographs of the equipment, rating plate or affected area, where safe to take them.','Any access restrictions or preferred working hours.'].map(item => <li key={item} className="border-t border-hairline pt-4">{item}</li>)}</ul></div>
      </Container>
      <CtaBand onNavigate={onNavigate} title="Ready to take the first step?" body="Send us the details and we can discuss the appropriate next step." cta="Make an enquiry" />
    </SiteShell>
  )
}

export function PrivacyPage({ onNavigate = noop }: PageProps) {
  return (
    <SiteShell current="privacy" onNavigate={onNavigate}>
      <PageHero crumb="Privacy policy" title="Your information should be handled with care." lede="This page explains the intended privacy principles for enquiries made through the Empowered Technologies website. The final policy must be checked against the company's actual systems and approved before production use." onNavigate={onNavigate} />
      <Container className="max-w-4xl py-16 sm:py-24">
        <div className="mb-10"><DemoTag>Publication draft — requires company and legal review</DemoTag><p className="mt-4 font-sans text-xs text-mineral">Last reviewed: 12 December 2026</p></div>
        <div className="space-y-10 font-sans text-[15px] leading-relaxed text-ink-soft">
          <section><h2 className="font-display text-2xl text-graphite">1. Who is responsible</h2><p className="mt-3">{COMPANY.legalName} is the organisation identified by this website. Before publication, the company should confirm its registered contact details and the appropriate privacy contact for requests about personal information.</p></section>
          <section><h2 className="font-display text-2xl text-graphite">2. Information you may provide</h2><p className="mt-3">An enquiry may ask for your name, telephone number, email address, property location, company name where relevant, details of the service requested and any photographs or documents you choose to attach. Please do not include passwords, payment-card details or unrelated sensitive information.</p></section>
          <section><h2 className="font-display text-2xl text-graphite">3. Why information may be used</h2><p className="mt-3">The intended purposes are to review and respond to service enquiries, clarify technical requirements, prepare quotations, arrange assessments and maintain appropriate records of customer communications. The company must confirm its actual purposes and lawful basis before this draft is adopted.</p></section>
          <section><h2 className="font-display text-2xl text-graphite">4. Sharing and service providers</h2><p className="mt-3">Information should only be shared where necessary for the stated purposes, required by law or otherwise authorised. The company should identify the hosting, email, storage and other providers that actually process enquiry information before publishing a final list or making specific assurances.</p></section>
          <section><h2 className="font-display text-2xl text-graphite">5. Retention and security</h2><p className="mt-3">The company should document how long enquiry records and attachments are retained, who can access them, and the technical and organisational safeguards in place. No specific retention period or security certification is claimed by this draft.</p></section>
          <section><h2 className="font-display text-2xl text-graphite">6. Your choices and requests</h2><p className="mt-3">You should be able to contact the company to ask about personal information associated with an enquiry or to raise a privacy concern. Add a verified privacy email or postal address here before launch. Applicable rights and response procedures should be confirmed against Kenyan data-protection requirements.</p></section>
          <section><h2 className="font-display text-2xl text-graphite">7. Contact</h2><p className="mt-3">Privacy contact: to be confirmed by Empowered Technologies Limited. Do not treat the absence of contact details on this draft as a completed privacy-request channel.</p></section>
        </div>
      </Container>
    </SiteShell>
  )
}

export function EnquiriesAdminPage({ onNavigate = noop }: PageProps) {
  return (
    <SiteShell current="admin" onNavigate={onNavigate}>
      <PageHero crumb="Enquiries" title="Enquiry management." lede="A staff-facing workspace is planned for reviewing and managing customer enquiries. It is not enabled in this frontend-only project." onNavigate={onNavigate} />
      <Container className="py-16 sm:py-24">
        <div className="border border-hairline bg-limestone p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3"><DemoTag>Not connected</DemoTag><span className="font-sans text-xs text-mineral">Internal feature — not a public customer portal</span></div>
          <Heading size="md" className="mt-8">There is no live enquiry inbox or authentication service connected.</Heading>
          <p className="mt-5 max-w-2xl font-sans text-sm leading-relaxed text-ink-soft">The current enquiry form has no configured API endpoint. This screen therefore does not display, store or modify customer records. A production admin area must be backed by server-side authentication, role-based access, audit logging, protected data storage and tested authorisation on every request.</p>
          <div className="mt-8 grid gap-4 border-t border-hairline pt-6 sm:grid-cols-2">
            {[
              ['Authentication', 'Use a managed identity provider or a securely maintained server-side session.'],
              ['Access control', 'Restrict access to authorised staff and enforce permissions on the server.'],
              ['Enquiry storage', 'Connect a validated API and database with appropriate retention controls.'],
              ['Audit and operations', 'Record access and status changes, and define backup and incident procedures.'],
            ].map(([title, body]) => <div key={title}><h3 className="font-display text-lg text-graphite">{title}</h3><p className="mt-2 font-sans text-sm leading-relaxed text-ink-soft">{body}</p></div>)}
          </div>
        </div>
      </Container>
    </SiteShell>
  )
}

import React from 'react'
import { SiteShell, PageHero, CtaBand } from '../shared/components/Sections'
import { Container, Heading, Marker, Photo, DemoTag } from '../shared/components/Primitives'
import { ProcessTimeline } from '../shared/components/ProcessTimeline'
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
      <PageHero crumb="Privacy policy" title="Your information should be handled with care." lede="This policy explains how Empowered Technologies Limited intends to handle personal data in connection with this website and customer enquiries. Complete the marked company details and verify the actual production systems before publication." onNavigate={onNavigate} />
      <Container className="max-w-4xl py-16 sm:py-24">
        <div className="mb-10 border-l-2 border-mineral pl-5">
          <p className="font-sans text-sm font-medium text-graphite">Effective date: [Effective Date]</p>
          <p className="mt-2 font-sans text-sm text-mineral">Policy owner: [Company/Site Name] · Privacy contact: [Contact Email]</p>
          <p className="mt-3 font-sans text-xs leading-relaxed text-mineral">Publication draft: verify the company's real data flows, processors, retention schedule and contact details before adopting this policy.</p>
        </div>
        <div className="space-y-10 font-sans text-[15px] leading-relaxed text-ink-soft">
          <section><h2 className="font-display text-2xl text-graphite">1. Who we are and applicable law</h2><p className="mt-3">[Company/Site Name] ("we", "us" or "our") is responsible for personal data processed through this website, subject to the roles determined by the actual service arrangements. We aim to handle personal data in accordance with the Kenya Data Protection Act, 2019, its regulations and other applicable Kenyan law. This policy applies to website visitors and people who contact us through channels we publish.</p><p className="mt-3">Our registered or principal business address is [Company Address]. For privacy questions and requests, contact [Contact Email] or [Postal Address / Telephone].</p></section>
          <section><h2 className="font-display text-2xl text-graphite">2. Personal data we may collect</h2><p className="mt-3">The enquiry form is designed to request customer type (residential or commercial), service and requirement, name, company name where relevant, telephone number, email address, property location, project description, consent confirmation and an optional image or PDF attachment. Please do not submit passwords, payment-card information or unrelated sensitive information.</p><p className="mt-3">The reviewed frontend currently has no enquiry API endpoint connected. The form therefore cannot currently submit or store an enquiry through this website. Do not assume that completing it has sent us your details until a live submission service is implemented and tested.</p><p className="mt-3">Hosting or security providers may generate technical logs such as IP address, browser and device information, requested pages, timestamps and error events. Confirm actual log fields and retention settings with the provider before launch.</p></section>
          <section><h2 className="font-display text-2xl text-graphite">3. Purposes and lawful bases</h2><p className="mt-3">When the relevant service is enabled, we may use enquiry information to respond to requests, clarify technical requirements, arrange assessments, prepare quotations, provide services, communicate about work and maintain appropriate business records. Technical information may be used to operate, secure, troubleshoot and improve the website.</p><p className="mt-3">Depending on the circumstances, processing may be based on steps requested before entering a contract, performance of a contract, compliance with a legal obligation, your consent, or another lawful basis permitted by Kenyan law. Where we rely on consent, you may withdraw it; withdrawal does not affect processing lawfully carried out before withdrawal.</p></section>
          <section><h2 className="font-display text-2xl text-graphite">4. Cookies and analytics</h2><p className="mt-3">The reviewed frontend does not include a configured analytics provider or cookie-consent platform. We therefore do not claim that Google Analytics, advertising cookies or other analytics trackers are currently in use. The hosting environment may still use essential technical mechanisms or server logs. Before adding analytics, advertising, embedded media or non-essential cookies, we will update this policy and implement notices and choices required by applicable law.</p></section>
          <section><h2 className="font-display text-2xl text-graphite">5. Third-party processors and international transfers</h2><p className="mt-3">Where the relevant service is enabled, personal data may be processed by providers acting on our instructions, such as website hosting and content delivery providers, secure email providers, enquiry storage or database providers, and technical support providers. We may also disclose information where required by law or to protect legal rights.</p><p className="mt-3">We will identify actual providers and their roles in our data-processing records. We do not publish credentials, API keys or confidential system details here. Some providers may process data outside Kenya. Before such a transfer, we will apply safeguards and conditions required by Kenyan law. Current providers and processing countries: [List actual providers and countries, or state none after verification].</p></section>
          <section><h2 className="font-display text-2xl text-graphite">6. Data protection and security</h2><p className="mt-3">We intend to apply reasonable technical and organisational measures appropriate to the information and risks. These may include access controls, least-privilege permissions, secure transmission, system updates, protected backups, confidentiality obligations and incident procedures. Only describe safeguards that have actually been implemented and tested; this policy does not claim a certification or guarantee that every system is risk-free.</p><p className="mt-3">No method of transmitting or storing information over the internet is completely secure. Although we take reasonable steps to protect information, absolute security cannot be guaranteed. If a personal data breach occurs, we will assess and notify affected people and the relevant authority where and as required by Kenyan law.</p></section>
          <section><h2 className="font-display text-2xl text-graphite">7. Retention</h2><p className="mt-3">We keep personal data only for as long as reasonably necessary for its purpose, including responding to enquiries, providing services, meeting legal or accounting obligations, resolving disputes and establishing or defending legal claims. Data no longer required should be securely deleted or anonymised. Approved retention schedule: [Insert retention periods by data category before launch].</p></section>
          <section><h2 className="font-display text-2xl text-graphite">8. Your data protection rights</h2><p className="mt-3">Subject to the conditions and limits in applicable law, you may have the right to be informed about use of your personal data; request access; request correction of inaccurate, incomplete or misleading data; request deletion where legally applicable; object to or request restriction of certain processing; withdraw consent where processing is based on consent; and request portability where statutory requirements apply.</p><p className="mt-3">To exercise a right, contact [Contact Email] with enough information to identify the relevant records and understand your request. We may verify your identity before responding. We will handle requests within the period required by Kenyan law and explain any lawful reason if we cannot fully comply. You may also lodge a complaint with the Office of the Data Protection Commissioner (ODPC) in Kenya.</p></section>
          <section><h2 className="font-display text-2xl text-graphite">9. Children and sensitive information</h2><p className="mt-3">This website is intended for people seeking residential or commercial technical services, not as a service directed to children. Please do not submit children's personal data or sensitive personal data unless genuinely necessary, lawful and requested through an appropriate channel. If you believe a child's information has been submitted improperly, contact [Contact Email].</p></section>
          <section><h2 className="font-display text-2xl text-graphite">10. Website misuse, scraping and intellectual property</h2><p className="mt-3">You may use this website for lawful enquiries. Unless we have given prior written permission or the activity is expressly permitted by applicable law, you must not scrape, harvest, extract, index or data-mine website content or personal information at scale; use automated bots, crawlers or scripts to access or copy the website (except reputable search-engine crawlers for ordinary indexing in accordance with published crawler rules); interfere with, overload, probe or bypass website security; reproduce, republish, sell or commercially exploit website text, images, designs, code, logos or brand assets; reverse-engineer protected components; impersonate us or misrepresent affiliation; or use the website for spam, fraud or unlawful purposes.</p><p className="mt-3">Rights in the website's original content, design, software and brand assets are reserved by [Company/Site Name] or their respective rights holders. Nothing here restricts rights that cannot lawfully be excluded, including statutory exceptions. We may take proportionate legal or technical action against misuse.</p></section>
          <section><h2 className="font-display text-2xl text-graphite">11. External links, availability and liability</h2><p className="mt-3">This website may link to third-party websites or services. Those services are operated independently; their privacy practices and content are their own responsibility. A link does not mean we endorse or control the external service. We aim to keep this website available and accurate but do not guarantee uninterrupted, error-free or always-current access. To the extent permitted by law, we are not liable for losses caused by temporary downtime, technical interruptions, malicious activity outside our reasonable control or third-party websites. Nothing excludes liability or rights that cannot be excluded under applicable law.</p></section>
          <section><h2 className="font-display text-2xl text-graphite">12. Changes to this policy</h2><p className="mt-3">We may update this policy when our practices, services or legal obligations change. The updated version will be published here with a revised effective date. Please review it periodically.</p></section>
          <section><h2 className="font-display text-2xl text-graphite">13. Governing law and contact</h2><p className="mt-3">This policy and disputes relating to it are governed by the laws of Kenya, subject to mandatory rights and legal requirements. Contact [Company/Site Name], [Company Address], [Contact Email] or [Telephone] for privacy questions, rights requests or complaints. You may also contact the Office of the Data Protection Commissioner in Kenya.</p></section>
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

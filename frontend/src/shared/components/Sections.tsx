import React from 'react'
import { Container, Heading, Button, Photo, Marker, Reveal } from './Primitives'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'
import type { Navigate, PageKey } from '../site'

export function SiteShell({ current, onNavigate, children }: { current: PageKey; onNavigate: Navigate; children: React.ReactNode }) {
  return (
    <div className="min-h-full bg-porcelain font-sans text-graphite">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-graphite focus:px-4 focus:py-2 focus:text-porcelain">
        Skip to content
      </a>
      <SiteHeader current={current} onNavigate={onNavigate} />
      <main id="main">{children}</main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  )
}

/** Inner-page hero: breadcrumb, large light headline, lede, and an optional photograph set on the grid. */
export function PageHero({
  crumb,
  title,
  lede,
  image,
  imageAlt,
  onNavigate,
  dark,
}: {
  crumb: string
  title: React.ReactNode
  lede: string
  image?: string
  imageAlt?: string
  onNavigate: Navigate
  dark?: boolean
}) {
  return (
    <section className={dark ? 'bg-graphite text-ivory' : ''}>
      <Container className="pb-12 pt-10 sm:pb-16 sm:pt-14">
        <nav aria-label="Breadcrumb" className={`mb-10 font-sans text-xs ${dark ? 'text-stone' : 'text-mineral'}`}>
          <button type="button" onClick={() => onNavigate('home')} className="hover:underline">Home</button>
          <span className="mx-2" aria-hidden>/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className={image ? 'lg:col-span-7' : 'lg:col-span-10'}>
            <Heading as="h1" size="xl">{title}</Heading>
          </div>
          <div className={image ? 'lg:col-span-5' : 'lg:col-span-6 lg:col-start-7'}>
            <p className={`max-w-md font-sans text-base leading-relaxed sm:text-lg ${dark ? 'text-ivory/75' : 'text-ink-soft'}`}>{lede}</p>
          </div>
        </div>
      </Container>
      {image && (
        <Container>
          <Photo src={image} alt={imageAlt ?? ''} ratio="aspect-[4/3] sm:aspect-[21/9]" />
        </Container>
      )}
    </section>
  )
}

/** A numbered, typography-led list on hairlines — the brand's default for service scopes. */
export function ScopeList({ items, tone = 'dark' }: { items: { title: string; body: string }[]; tone?: 'dark' | 'light' }) {
  const rule = tone === 'dark' ? 'border-hairline' : 'border-white/12'
  const body = tone === 'dark' ? 'text-ink-soft' : 'text-ivory/70'
  const num = tone === 'dark' ? 'text-mineral' : 'text-stone'
  return (
    <ol className={`border-b ${rule}`}>
      {items.map((it, i) => (
        <li key={it.title} className={`grid gap-2 border-t ${rule} py-6 sm:grid-cols-12 sm:gap-6`}>
          <span className={`font-display text-xs tabular-nums ${num} sm:col-span-1 sm:pt-1.5`}>{String(i + 1).padStart(2, '0')}</span>
          <h3 className="font-display text-xl font-normal tracking-tight sm:col-span-4">{it.title}</h3>
          <p className={`font-sans text-[15px] leading-relaxed ${body} sm:col-span-7`}>{it.body}</p>
        </li>
      ))}
    </ol>
  )
}

/** Closing call to action, shared by every page. */
export function CtaBand({
  onNavigate,
  title = "Let's Make Your Environment Work Better.",
  body = "Tell us about your requirements. Let's explore the right technical solution.",
  cta = 'Start a Conversation',
  n,
}: {
  onNavigate: Navigate
  title?: string
  body?: string
  cta?: string
  n?: string
}) {
  return (
    <section className="bg-limestone">
      <Container className="py-20 sm:py-28">
        {n && <Marker n={n} label="Enquiries" />}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <Heading size="lg">{title}</Heading>
          </Reveal>
          <div className="lg:col-span-4">
            <p className="mb-8 max-w-sm font-sans text-base leading-relaxed text-ink-soft">{body}</p>
            <Button onClick={() => onNavigate('contact')}>{cta}</Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

/** Two-column editorial block: marker + heading left, body right. */
export function Statement({ n, label, title, children }: { n: string; label: string; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <Container className="py-20 sm:py-28">
      <Marker n={n} label={label} />
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Heading size="lg">{title}</Heading>
        </div>
        <div className="space-y-5 font-sans text-base leading-relaxed text-ink-soft lg:col-span-5 lg:col-start-8">{children}</div>
      </div>
    </Container>
  )
}

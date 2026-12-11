import React from 'react'
import { Reveal } from './Primitives'

export const PROCESS = [
  {
    title: 'Consultation',
    body: 'We listen first: how the space is used, what is not working, the equipment already in place and any constraints on access, timing or budget.',
  },
  {
    title: 'Technical Assessment',
    body: 'An engineer reviews the site and the existing systems, then sets out recommended options with a clear written scope and quotation.',
  },
  {
    title: 'Execution',
    body: 'Installation, repair or servicing carried out to the agreed scope, with tidy working practices and the system tested and explained on completion.',
  },
  {
    title: 'Continued Support',
    body: 'Maintenance scheduling, service records and a point of contact for questions, so performance is looked after beyond the first visit.',
  },
]

/** Horizontal on desktop (a measured rule with four stations), vertical on mobile. */
export function ProcessTimeline({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const rule = tone === 'dark' ? 'bg-hairline' : 'bg-white/15'
  const dot = tone === 'dark' ? 'border-graphite bg-porcelain' : 'border-ivory bg-graphite'
  const body = tone === 'dark' ? 'text-ink-soft' : 'text-ivory/70'
  const num = tone === 'dark' ? 'text-mineral' : 'text-stone'
  return (
    <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
      <span aria-hidden className={`absolute left-[5px] top-2 bottom-2 w-px lg:left-0 lg:right-0 lg:top-[5px] lg:bottom-auto lg:h-px lg:w-auto ${rule}`} />
      {PROCESS.map((s, i) => (
        <Reveal key={s.title} delay={i * 0.05} className="relative pl-8 lg:pl-0 lg:pt-10">
          <li className="list-none">
            <span aria-hidden className={`absolute left-0 top-1 h-[11px] w-[11px] rounded-full border ${dot} lg:top-0`} />
            <span className={`font-display text-xs tabular-nums ${num}`}>Stage {String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-2 font-display text-2xl font-light tracking-tight">{s.title}</h3>
            <p className={`mt-3 max-w-xs font-sans text-[15px] leading-relaxed ${body}`}>{s.body}</p>
          </li>
        </Reveal>
      ))}
    </ol>
  )
}

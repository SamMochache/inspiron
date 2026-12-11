import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Logo } from './Logo'
import { Container } from './Primitives'
import { NAV, SERVICE_MENU, type Navigate, type PageKey } from '../site'

const EASE = [0.23, 1, 0.32, 1] as const
const SERVICE_PAGES: PageKey[] = ['services', 'residential', 'commercial', 'hvac', 'refrigeration', 'maintenance', 'process']

export function SiteHeader({ current, onNavigate }: { current: PageKey; onNavigate: Navigate }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const servicesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  useEffect(() => {
    if (!servicesOpen) return
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !servicesRef.current?.contains(e.target as Node)) setServicesOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', close)
    }
  }, [servicesOpen])

  const go = (p: PageKey) => {
    setMenuOpen(false)
    setServicesOpen(false)
    onNavigate(p)
  }
  const isActive = (p: PageKey) => (p === 'services' ? SERVICE_PAGES.includes(current) : current === p)

  return (
    <header className="sticky top-0 z-[100] border-b border-hairline bg-porcelain/95">
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Logo onClick={() => go('home')} />

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) =>
            item.page === 'services' ? (
              <div key={item.page} ref={servicesRef} className="relative">
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  onClick={() => setServicesOpen((o) => !o)}
                  className={`flex items-center gap-1 py-2 font-sans text-sm transition-colors duration-150 ease-out ${isActive('services') ? 'text-graphite' : 'text-mineral hover:text-graphite'}`}
                >
                  Services
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ease-out ${servicesOpen ? 'rotate-180' : ''}`} aria-hidden />
                </button>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: EASE }}
                      className="absolute left-1/2 top-full mt-4 grid w-[620px] -translate-x-1/2 grid-cols-3 gap-8 border border-hairline bg-porcelain p-8 shadow-[0_24px_48px_-24px_rgba(34,40,43,0.25)]"
                    >
                      <MenuColumn title="Residential" items={SERVICE_MENU.residential} onPick={go} />
                      <MenuColumn title="Commercial" items={SERVICE_MENU.commercial} onPick={go} />
                      <MenuColumn title="Company" items={SERVICE_MENU.company} onPick={go} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                key={item.page}
                type="button"
                onClick={() => go(item.page)}
                aria-current={isActive(item.page) ? 'page' : undefined}
                className={`relative py-2 font-sans text-sm transition-colors duration-150 ease-out ${isActive(item.page) ? 'text-graphite' : 'text-mineral hover:text-graphite'}`}
              >
                {item.label}
                {isActive(item.page) && <span className="absolute inset-x-0 -bottom-[23px] h-px bg-graphite" aria-hidden />}
              </button>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go('contact')}
            className="hidden h-10 items-center whitespace-nowrap bg-graphite px-5 font-sans text-sm font-medium text-porcelain transition-colors duration-200 ease-out hover:bg-graphite-2 sm:inline-flex"
          >
            Request a Quote
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-primary-navigation"
            className="flex h-10 w-10 items-center justify-center border border-hairline text-graphite lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            id="mobile-primary-navigation"
            className="fixed inset-0 z-[110] flex h-[100dvh] min-h-[100svh] flex-col overflow-y-auto overscroll-contain bg-graphite text-ivory lg:hidden"
          >
            <Container className="flex h-[72px] shrink-0 items-center justify-between">
              <Logo tone="light" onClick={() => go('home')} />
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu" className="flex h-10 w-10 items-center justify-center border border-white/20">
                <X className="h-5 w-5" aria-hidden />
              </button>
            </Container>
            <Container className="flex min-h-0 flex-1 flex-col pb-10 pt-6">
              <nav aria-label="Mobile" className="flex flex-col">
                {NAV.map((item, i) => (
                  <button
                    key={item.page}
                    type="button"
                    onClick={() => go(item.page)}
                    className="flex items-baseline gap-5 border-b border-white/10 py-4 text-left"
                  >
                    <span className="font-display text-xs tabular-nums text-stone">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-display text-3xl font-light tracking-tight">{item.label}</span>
                  </button>
                ))}
              </nav>
              <div className="mt-8 grid grid-cols-2 gap-6">
                {(['residential', 'commercial'] as const).map((k) => (
                  <div key={k}>
                    <p className="mb-3 font-sans text-xs text-stone">{k === 'residential' ? 'Residential' : 'Commercial'}</p>
                    <ul className="space-y-2">
                      {SERVICE_MENU[k].map((s) => (
                        <li key={s.label}>
                          <button type="button" onClick={() => go(s.page)} className="text-left font-sans text-sm text-ivory/85">
                            {s.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => go('contact')}
                className="mt-auto h-12 w-full bg-porcelain font-sans text-sm font-medium text-graphite"
              >
                Request a Quote
              </button>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function MenuColumn({ title, items, onPick }: { title: string; items: { label: string; page: PageKey }[]; onPick: (p: PageKey) => void }) {
  return (
    <div>
      <p className="mb-4 border-b border-hairline pb-3 font-sans text-xs text-mineral">{title}</p>
      <ul className="space-y-3">
        {items.map((s) => (
          <li key={s.label}>
            <button type="button" onClick={() => onPick(s.page)} className="text-left font-sans text-sm text-graphite transition-colors duration-150 ease-out hover:text-mineral">
              {s.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

import React, { useState } from 'react'

import Home from '../xb98UnaBtccyvQGteSUAcu.frame'
import About from '../pLMrUAB3AE1z3SaTyNp9qj.frame'
import Services from '../uz9GP14Eg1Z6mrUPouXmSV.frame'
import Residential from '../mX4yAuVF9kPAkpt6rdCX2m.frame'
import Commercial from '../vS1EDfKX7Q3abhxEHUtdyY.frame'
import ServiceDetail from '../r72YkPP48PsGVYcAcrdviD.frame'
import Projects from '../nTjScAyRPpae4TdpXEJj4D.frame'
import Process from '../b5XW2Vrm9R8xnEnGYgnTtQ.frame'
import Contact from '../heK9z7t7my218RJLabhUUx.frame'
import Privacy from '../qZNTiJNaY3gVKixgmSL7pn.frame'
import Admin from '../cqBE9QuYV7Jpue1z34FCyX.frame'

import type { Navigate, PageKey } from '../shared/site'

const FRAME_TO_PAGE: Record<string, PageKey> = {
  xb98UnaBtccyvQGteSUAcu: 'home',
  pLMrUAB3AE1z3SaTyNp9qj: 'about',
  uz9GP14Eg1Z6mrUPouXmSV: 'services',
  mX4yAuVF9kPAkpt6rdCX2m: 'residential',
  vS1EDfKX7Q3abhxEHUtdyY: 'commercial',
  r72YkPP48PsGVYcAcrdviD: 'hvac',
  nTjScAyRPpae4TdpXEJj4D: 'projects',
  b5XW2Vrm9R8xnEnGYgnTtQ: 'process',
  heK9z7t7my218RJLabhUUx: 'contact',
  qZNTiJNaY3gVKixgmSL7pn: 'privacy',
  cqBE9QuYV7Jpue1z34FCyX: 'admin',
}

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export const folders = [
  { id: 'company', name: 'Company', frames: ['xb98UnaBtccyvQGteSUAcu', 'pLMrUAB3AE1z3SaTyNp9qj', 'nTjScAyRPpae4TdpXEJj4D', 'b5XW2Vrm9R8xnEnGYgnTtQ'] },
  { id: 'services', name: 'Services', frames: ['uz9GP14Eg1Z6mrUPouXmSV', 'mX4yAuVF9kPAkpt6rdCX2m', 'vS1EDfKX7Q3abhxEHUtdyY', 'r72YkPP48PsGVYcAcrdviD'] },
  { id: 'enquiries', name: 'Enquiries & legal', frames: ['heK9z7t7my218RJLabhUUx', 'cqBE9QuYV7Jpue1z34FCyX', 'qZNTiJNaY3gVKixgmSL7pn'] },
]

type Props = { start?: string }

export default function Website({ start }: Props) {
  const [page, setPage] = useState<PageKey>(() => (start && FRAME_TO_PAGE[start]) || 'home')
  const [customer, setCustomer] = useState<'residential' | 'commercial' | ''>('')

  const onNavigate: Navigate = (p, opts) => {
    if (opts?.customer) setCustomer(opts.customer)
    else if (p === 'residential' || p === 'commercial') setCustomer(p)
    setPage(p)
    if (typeof window !== 'undefined') window.scrollTo({ top: 0 })
  }

  switch (page) {
    case 'about':
      return <About onNavigate={onNavigate} />
    case 'services':
      return <Services onNavigate={onNavigate} />
    case 'residential':
      return <Residential onNavigate={onNavigate} />
    case 'commercial':
      return <Commercial onNavigate={onNavigate} />
    case 'hvac':
    case 'refrigeration':
    case 'maintenance':
      return <ServiceDetail service={page} audience={customer || 'residential'} onNavigate={onNavigate} />
    case 'projects':
      return <Projects onNavigate={onNavigate} />
    case 'process':
      return <Process onNavigate={onNavigate} />
    case 'contact':
      return <Contact customer={customer} onNavigate={onNavigate} />
    case 'privacy':
      return <Privacy onNavigate={onNavigate} />
    case 'admin':
      return <Admin onNavigate={onNavigate} />
    default:
      return <Home onNavigate={onNavigate} />
  }
}

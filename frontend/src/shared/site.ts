export type PageKey =
  | 'home'
  | 'about'
  | 'services'
  | 'residential'
  | 'commercial'
  | 'hvac'
  | 'refrigeration'
  | 'maintenance'
  | 'projects'
  | 'process'
  | 'contact'
  | 'privacy'
  | 'admin'

export type Navigate = (page: PageKey, opts?: { customer?: 'residential' | 'commercial'; service?: string }) => void

/**
 * Verified company details. Only the Instagram account was supplied.
 * Everything set to null stays hidden or is shown as "to be confirmed"
 * until the company provides it. Never fill these in with guesses.
 */
export const COMPANY = {
  legalName: 'Empowered Technologies Limited',
  shortName: 'Empowered Technologies',
  instagram: 'https://www.instagram.com/fyxtech/',
  instagramHandle: '@fyxtech',
  phone: null as string | null,
  whatsapp: null as string | null,
  email: null as string | null,
  address: null as string | null,
  /** Path to the supplied logo file. Null until the original artwork is uploaded. */
  logoSrc: null as string | null,
}

/** Temporary concept photography — AI-generated, to be replaced with company photography. */
export const IMG = {
  hero: 'https://cdn.magicpatterns.com/patterns/generated-images/53d782db-2365-4972-9753-ac483c9b9f10.jpg',
  residential: 'https://cdn.magicpatterns.com/patterns/generated-images/0f0f674d-f9e8-4735-ae3e-1792f4e4b0c7.jpg',
  commercialPlant: 'https://cdn.magicpatterns.com/patterns/generated-images/a2fbec4b-07aa-491e-923a-6ccbd8c553a8.jpg',
  refrigeration: 'https://cdn.magicpatterns.com/patterns/generated-images/875f52a5-75c6-4732-87b5-784b6600f80e.jpg',
  technician: 'https://cdn.magicpatterns.com/patterns/generated-images/3a0af5d3-b92b-4d1d-a4fe-50dc5b0f10c9.jpg',
  ductwork: 'https://cdn.magicpatterns.com/patterns/generated-images/4e321b98-95a1-42c5-a440-8fec00e1b6c6.jpg',
  office: 'https://cdn.magicpatterns.com/patterns/generated-images/f0fbd339-1c23-4939-adf2-ae67a18fbab1.jpg',
  plantRoom: 'https://cdn.magicpatterns.com/patterns/generated-images/4f8fa1b0-5324-4400-ad0f-49ab043d89ff.jpg',
  maintenance: 'https://cdn.magicpatterns.com/patterns/generated-images/ea7fe3cc-5740-4993-818f-1f5269640504.jpg',
  hospitality: 'https://cdn.magicpatterns.com/patterns/generated-images/79685813-4776-413a-9f60-ceea9c6042e6.jpg',
}

export const NAV: { label: string; page: PageKey }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Services', page: 'services' },
  { label: 'Projects', page: 'projects' },
  { label: 'Contact', page: 'contact' },
]

export const SERVICE_MENU = {
  residential: [
    { label: 'Residential overview', page: 'residential' as PageKey },
    { label: 'Home air conditioning', page: 'hvac' as PageKey },
    { label: 'Domestic refrigeration', page: 'refrigeration' as PageKey },
    { label: 'Servicing & maintenance', page: 'maintenance' as PageKey },
  ],
  commercial: [
    { label: 'Commercial overview', page: 'commercial' as PageKey },
    { label: 'Commercial HVAC', page: 'hvac' as PageKey },
    { label: 'Refrigeration infrastructure', page: 'refrigeration' as PageKey },
    { label: 'Planned maintenance', page: 'maintenance' as PageKey },
  ],
  company: [
    { label: 'All services', page: 'services' as PageKey },
    { label: 'Our process', page: 'process' as PageKey },
  ],
}

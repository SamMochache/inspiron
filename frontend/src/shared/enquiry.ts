/**
 * Enquiry contract shared by the form and (when deployed) the server route.
 * The same `validateEnquiry` runs in the browser and must run again server-side.
 */
export type Enquiry = {
  customer: 'residential' | 'commercial' | ''
  service: 'hvac' | 'refrigeration' | 'appliances' | 'maintenance' | 'other' | ''
  requirement: 'purchase' | 'installation' | 'repair' | 'servicing' | 'maintenance' | 'assessment' | 'other' | ''
  name: string
  company: string
  phone: string
  email: string
  location: string
  description: string
  consent: boolean
  /** Honeypot — real visitors never see or fill this. */
  website: string
}

export const EMPTY_ENQUIRY: Enquiry = {
  customer: '',
  service: '',
  requirement: '',
  name: '',
  company: '',
  phone: '',
  email: '',
  location: '',
  description: '',
  consent: false,
  website: '',
}

export type Errors = Partial<Record<keyof Enquiry | 'file', string>>

export const MAX_FILE_BYTES = 10 * 1024 * 1024
export const ACCEPTED_FILES = ['image/jpeg', 'image/png', 'image/heic', 'image/webp', 'application/pdf']

export function validateStep(step: number, e: Enquiry, file: File | null): Errors {
  const err: Errors = {}
  if (step === 0 && !e.customer) err.customer = 'Choose residential or commercial.'
  if (step === 1 && !e.service) err.service = 'Choose the service this relates to.'
  if (step === 2 && !e.requirement) err.requirement = 'Choose the type of requirement.'
  if (step === 3) {
    if (e.name.trim().length < 2) err.name = 'Enter your full name.'
    if (e.customer === 'commercial' && e.company.trim().length < 2) err.company = 'Enter the company name.'
    if (!/^[+()\d\s-]{7,20}$/.test(e.phone.trim())) err.phone = 'Enter a telephone number we can call.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email.trim())) err.email = 'Enter a valid email address.'
    if (e.location.trim().length < 2) err.location = 'Tell us where the property is.'
    if (e.description.trim().length < 20) err.description = 'Describe the requirement in at least 20 characters.'
    if (e.description.length > 3000) err.description = 'Keep the description under 3,000 characters.'
    if (!e.consent) err.consent = 'Please confirm we may use these details to respond.'
    if (file) {
      if (!ACCEPTED_FILES.includes(file.type)) err.file = 'Attach a JPG, PNG, HEIC, WebP or PDF file.'
      else if (file.size > MAX_FILE_BYTES) err.file = 'Attachments must be 10 MB or smaller.'
    }
  }
  return err
}

/**
 * Where enquiries are sent. In the production build this is the Next.js route
 * `/api/enquiries`, which re-validates, rejects honeypot/rate-limited traffic,
 * stores the enquiry in PostgreSQL and emails a notification.
 * Null in this design environment: there is no server here.
 */
export const ENQUIRY_ENDPOINT: string | null = null

export class BackendUnavailableError extends Error {}

export async function submitEnquiry(e: Enquiry, file: File | null): Promise<{ reference: string }> {
  if (!ENQUIRY_ENDPOINT) throw new BackendUnavailableError('No enquiry service is connected.')
  const body = new FormData()
  Object.entries(e).forEach(([k, v]) => body.append(k, String(v)))
  if (file) body.append('attachment', file)
  const res = await fetch(ENQUIRY_ENDPOINT, { method: 'POST', body })
  if (!res.ok) throw new Error(`Enquiry rejected (${res.status})`)
  const json = await res.json()
  if (!json?.reference) throw new Error('Enquiry was not confirmed by the server.')
  return { reference: json.reference }
}

export const LABELS = {
  customer: { residential: 'Residential', commercial: 'Commercial' },
  service: { hvac: 'HVAC', refrigeration: 'Refrigeration', appliances: 'Home appliances', maintenance: 'Maintenance', other: 'Other' },
  requirement: {
    purchase: 'Buying / product enquiry',
    installation: 'Installation',
    repair: 'Repair',
    servicing: 'Servicing',
    maintenance: 'Maintenance',
    assessment: 'Assessment',
    other: 'Other',
  },
} as const

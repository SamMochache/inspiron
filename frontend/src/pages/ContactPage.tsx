import React, { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Instagram, Paperclip, X, AlertCircle } from 'lucide-react'
import { SiteShell } from '../shared/components/Sections'
import { Container, Heading, Button } from '../shared/components/Primitives'
import {
  EMPTY_ENQUIRY,
  LABELS,
  validateStep,
  submitEnquiry,
  BackendUnavailableError,
  type Enquiry,
  type Errors,
} from '../shared/enquiry'
import { COMPANY, type Navigate } from '../shared/site'

type Props = { state?: 'accepted' | 'backend-unavailable'; startStep?: number; onNavigate?: Navigate; customer?: 'residential' | 'commercial' | '' }

const STEPS = ['Customer', 'What you need', 'Enquiry type', 'Your details']
const EASE = [0.23, 1, 0.32, 1] as const

export default function Contact(props: Props) {
  const { state, startStep = 0, customer: presetCustomer, onNavigate = () => {} } = { ...(typeof args === 'undefined' ? {} : args), ...props }
  const reduce = useReducedMotion()
  const [step, setStep] = useState(Math.min(Math.max(startStep, 0), 3))
  const [data, setData] = useState<Enquiry>({ ...EMPTY_ENQUIRY, customer: presetCustomer || '' })
  const [file, setFile] = useState<File | null>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'accepted' | 'unavailable' | 'failed'>(
    state === 'accepted' ? 'accepted' : state === 'backend-unavailable' ? 'unavailable' : 'idle',
  )
  const [reference, setReference] = useState(state === 'accepted' ? 'ET-DEMO-0001' : '')
  const fileRef = useRef<HTMLInputElement>(null)

  const set = <K extends keyof Enquiry>(k: K, v: Enquiry[K]) => {
    setData((d) => ({ ...d, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
  }

  const next = async () => {
    const err = validateStep(step, data, file)
    setErrors(err)
    if (Object.keys(err).length) return
    if (step < 3) return setStep(step + 1)
    if (data.website) return // honeypot tripped: silently drop, show nothing
    setStatus('submitting')
    try {
      const res = await submitEnquiry(data, file)
      setReference(res.reference)
      setStatus('accepted')
    } catch (e) {
      setStatus(e instanceof BackendUnavailableError ? 'unavailable' : 'failed')
    }
  }

  return (
    <SiteShell current="contact" onNavigate={onNavigate}>
      <Container className="pb-24 pt-10 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-10 font-sans text-xs text-mineral">
          <button type="button" onClick={() => onNavigate('home')} className="hover:underline">Home</button>
          <span className="mx-2" aria-hidden>/</span>
          <span aria-current="page">Contact</span>
        </nav>
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left: introduction, contact channels, step list */}
          <aside className="lg:col-span-4">
            <Heading as="h1" size="lg">Tell us about your requirements.</Heading>
            <p className="mt-6 max-w-sm font-sans text-base leading-relaxed text-ink-soft">
              Whether you’re looking to buy an appliance, arrange a repair or discuss technical services, tell us what you need and we’ll guide you through the next step.
            </p>

            <ol className="mt-12 hidden border-t border-hairline lg:block" aria-label="Enquiry steps">
              {STEPS.map((s, i) => (
                <li key={s} className="flex items-center gap-4 border-b border-hairline py-4" aria-current={i === step ? 'step' : undefined}>
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full border font-display text-[11px] tabular-nums ${
                      i < step ? 'border-graphite bg-graphite text-porcelain' : i === step ? 'border-graphite text-graphite' : 'border-hairline text-mineral'
                    }`}
                  >
                    {i < step ? <Check className="h-3 w-3" aria-hidden /> : i + 1}
                  </span>
                  <span className={`font-sans text-sm ${i === step ? 'font-medium text-graphite' : 'text-mineral'}`}>{s}</span>
                </li>
              ))}
            </ol>

            <div className="mt-12 space-y-5 border-t border-hairline pt-6">
              <p className="font-sans text-xs text-mineral">Other ways to reach us</p>
              <a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-sans text-sm text-graphite hover:underline">
                <Instagram className="h-4 w-4" aria-hidden /> Message {COMPANY.instagramHandle} on Instagram
              </a>
              {COMPANY.phone ? (
                <a href={`tel:${COMPANY.phone}`} className="block font-sans text-sm text-graphite hover:underline">Call {COMPANY.phone}</a>
              ) : null}
              {COMPANY.whatsapp ? (
                <a href={`https://wa.me/${COMPANY.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="block font-sans text-sm text-graphite hover:underline">
                  WhatsApp {COMPANY.whatsapp}
                </a>
              ) : null}
              {!COMPANY.phone && (
                <p className="max-w-xs border-l border-dashed border-mineral/60 pl-3 font-sans text-xs leading-relaxed text-mineral">
                  Click-to-call and WhatsApp appear here once the company’s telephone number is verified.
                </p>
              )}
            </div>
          </aside>

          {/* Right: the form */}
          <section className="lg:col-span-7 lg:col-start-6" aria-live="polite">
            {status === 'accepted' ? (
              <Outcome
                tone="ok"
                title="Enquiry received."
                body={`The enquiry service confirmed your enquiry with reference ${reference}. We will review the details and contact you using the information provided.`}
                action={<Button onClick={() => onNavigate('home')}>Return to home</Button>}
              />
            ) : status === 'unavailable' || status === 'failed' ? (
              <Outcome
                tone="warn"
                title="Your enquiry has not been sent."
                body={
                  status === 'unavailable'
                    ? 'The enquiry service is not connected in this preview, so nothing was submitted. Your answers are kept below — please contact us on Instagram in the meantime.'
                    : 'Something went wrong while sending, and the server did not confirm your enquiry. Your answers are kept — please try again.'
                }
                action={
                  <div className="flex flex-wrap gap-4">
                    <Button onClick={() => setStatus('idle')}>Back to my answers</Button>
                    <a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center border border-graphite/30 px-6 font-sans text-sm font-medium hover:border-graphite">
                      Open Instagram
                    </a>
                  </div>
                }
              />
            ) : (
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault()
                  next()
                }}
                className="relative border-t border-graphite"
              >
                <div className="flex items-baseline justify-between py-5">
                  <p className="font-display text-sm tabular-nums text-mineral">
                    {String(step + 1).padStart(2, '0')} <span className="text-hairline">/</span> 04
                  </p>
                  <div className="h-px w-32 bg-hairline sm:w-48" aria-hidden>
                    <motion.div className="h-px bg-graphite" animate={{ width: `${((step + 1) / 4) * 100}%` }} transition={{ duration: 0.25, ease: EASE }} />
                  </div>
                </div>

                {/* honeypot */}
                <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label>
                    Website
                    <input tabIndex={-1} autoComplete="off" value={data.website} onChange={(e) => set('website', e.target.value)} />
                  </label>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={step}
                    initial={reduce ? false : { opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? undefined : { opacity: 0, x: -12 }}
                    transition={{ duration: 0.2, ease: EASE }}
                  >
                    {step === 0 && (
                      <ChoiceGroup
                        legend="Who is the work for?"
                        name="customer"
                        value={data.customer}
                        error={errors.customer}
                        onChange={(v) => set('customer', v as Enquiry['customer'])}
                        options={[
                          ['residential', 'Residential', 'A home, apartment or private residence.'],
                          ['commercial', 'Commercial', 'A business, commercial property or facility.'],
                        ]}
                        cols={2}
                      />
                    )}
                    {step === 1 && (
                      <ChoiceGroup
                        legend="What are you interested in?"
                        name="service"
                        value={data.service}
                        error={errors.service}
                        onChange={(v) => set('service', v as Enquiry['service'])}
                        options={[
                          ['hvac', 'HVAC', 'Air conditioning, heating, ventilation.'],
                          ['refrigeration', 'Refrigeration', 'Cold rooms, chillers, display or domestic units.'],
                          ['appliances', 'Home appliances', 'Explore products, buying options or appliance support.'],
                          ['maintenance', 'Maintenance', 'Servicing or a maintenance plan.'],
                          ['other', 'Other', 'Not sure, or something else.'],
                        ]}
                        cols={2}
                      />
                    )}
                    {step === 2 && (
                      <ChoiceGroup
                        legend={data.service === 'appliances' ? 'What would you like help with?' : 'What type of requirement is it?'}
                        name="requirement"
                        value={data.requirement}
                        error={errors.requirement}
                        onChange={(v) => set('requirement', v as Enquiry['requirement'])}
                        options={(Object.keys(LABELS.requirement) as (keyof typeof LABELS.requirement)[])
                          .filter((k) => data.service === 'appliances' ? ['purchase', 'repair', 'servicing', 'other'].includes(k) : k !== 'purchase')
                          .map((k) => [k, LABELS.requirement[k], k === 'purchase' ? 'Ask about products, availability and buying options.' : k === 'repair' ? 'An appliance or system needs attention.' : ''])}
                        cols={3}
                      />
                    )}
                    {step === 3 && (
                      <fieldset>
                        <legend className="mb-2 font-display text-2xl font-light tracking-tight sm:text-3xl">Your details</legend>
                        <p className="mb-8 font-sans text-sm text-mineral">
                          {LABELS.customer[data.customer || 'residential']} · {data.service ? LABELS.service[data.service] : '—'} ·{' '}
                          {data.requirement ? LABELS.requirement[data.requirement] : '—'}
                        </p>
                        <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
                          <Field id="name" label="Full name" value={data.name} error={errors.name} onChange={(v) => set('name', v)} autoComplete="name" />
                          <Field
                            id="company"
                            label={data.customer === 'commercial' ? 'Company name' : 'Company name (if applicable)'}
                            value={data.company}
                            error={errors.company}
                            onChange={(v) => set('company', v)}
                            autoComplete="organization"
                          />
                          <Field id="phone" label="Telephone" type="tel" value={data.phone} error={errors.phone} onChange={(v) => set('phone', v)} autoComplete="tel" />
                          <Field id="email" label="Email address" type="email" value={data.email} error={errors.email} onChange={(v) => set('email', v)} autoComplete="email" />
                          <div className="sm:col-span-2">
                            <Field id="location" label="Property location" value={data.location} error={errors.location} onChange={(v) => set('location', v)} hint="Area or town is enough for now." />
                          </div>
                          <div className="sm:col-span-2">
                            <label htmlFor="description" className="mb-2 block font-sans text-sm font-medium">{data.service === 'appliances' ? 'What appliance are you interested in?' : 'Project description'}</label>
                            <textarea
                              id="description"
                              rows={5}
                              value={data.description}
                              onChange={(e) => set('description', e.target.value)}
                              aria-invalid={!!errors.description}
                              aria-describedby="description-hint"
                              placeholder={data.service === 'appliances' ? 'Tell us the appliance type, whether you want to buy, repair or service it, and any preferred brand or model. We can confirm availability with you.' : 'The space, the equipment involved, what is happening and any timing requirements.'}
                              className={`w-full resize-y border bg-transparent px-4 py-3 font-sans text-[15px] outline-none transition-[border-color] duration-150 ease-out placeholder:text-mineral/80 focus:border-graphite ${errors.description ? 'border-red-800' : 'border-hairline'}`}
                            />
                            <p id="description-hint" className={`mt-1.5 font-sans text-xs ${errors.description ? 'text-red-800' : 'text-mineral'}`}>
                              {errors.description ?? `${data.description.length} / 3000`}
                            </p>
                          </div>
                          <div className="sm:col-span-2">
                            <span className="mb-2 block font-sans text-sm font-medium">Product photo or file (optional)</span>
                            <input
                              ref={fileRef}
                              id="attachment"
                              type="file"
                              accept="image/jpeg,image/png,image/heic,image/webp,application/pdf"
                              className="sr-only"
                              onChange={(e) => {
                                setFile(e.target.files?.[0] ?? null)
                                setErrors((er) => ({ ...er, file: undefined }))
                              }}
                            />
                            {file ? (
                              <div className="flex items-center justify-between border border-hairline px-4 py-3">
                                <span className="flex min-w-0 items-center gap-3 font-sans text-sm">
                                  <Paperclip className="h-4 w-4 shrink-0 text-mineral" aria-hidden />
                                  <span className="truncate">{file.name}</span>
                                </span>
                                <button type="button" onClick={() => { setFile(null); if (fileRef.current) fileRef.current.value = '' }} aria-label="Remove attachment" className="text-mineral hover:text-graphite">
                                  <X className="h-4 w-4" aria-hidden />
                                </button>
                              </div>
                            ) : (
                              <label htmlFor="attachment" className="flex cursor-pointer items-center gap-3 border border-dashed border-hairline px-4 py-4 font-sans text-sm text-ink-soft transition-[border-color] duration-150 ease-out hover:border-graphite">
                                <Paperclip className="h-4 w-4 text-mineral" aria-hidden />
                                Attach a product photo, model number or relevant document — JPG, PNG, HEIC, WebP or PDF, up to 10 MB
                              </label>
                            )}
                            {errors.file && <p className="mt-1.5 font-sans text-xs text-red-800">{errors.file}</p>}
                          </div>
                          <div className="sm:col-span-2">
                            <label className="flex items-start gap-3 font-sans text-sm text-ink-soft">
                              <input type="checkbox" checked={data.consent} onChange={(e) => set('consent', e.target.checked)} className="mt-0.5 h-4 w-4 accent-graphite" aria-invalid={!!errors.consent} />
                              <span>
                                I agree that Empowered Technologies may use these details to respond to my enquiry, as described in the{' '}
                                <button type="button" onClick={() => onNavigate('privacy')} className="underline">Privacy Policy</button>.
                              </span>
                            </label>
                            {errors.consent && <p className="mt-1.5 pl-7 font-sans text-xs text-red-800">{errors.consent}</p>}
                          </div>
                        </div>
                      </fieldset>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-12 flex items-center justify-between border-t border-hairline pt-6">
                  {step > 0 ? (
                    <button type="button" onClick={() => setStep(step - 1)} className="font-sans text-sm text-mineral hover:text-graphite">
                      Back
                    </button>
                  ) : (
                    <span />
                  )}
                  <Button type="submit" disabled={status === 'submitting'}>
                    {step < 3 ? 'Continue' : status === 'submitting' ? 'Sending…' : 'Send enquiry'}
                  </Button>
                </div>
              </form>
            )}
          </section>
        </div>
      </Container>
    </SiteShell>
  )
}

export const args = {
  state: 'live',
  startStep: 0,
}

export const argTypes = {
  state: { control: 'select', options: ['live', 'accepted', 'backend-unavailable'] },
  startStep: { control: 'range', min: 0, max: 3, step: 1 },
}

function ChoiceGroup({
  legend,
  name,
  value,
  options,
  onChange,
  error,
  cols,
}: {
  legend: string
  name: string
  value: string
  options: (readonly [string, string, string])[] | [string, string, string][]
  onChange: (v: string) => void
  error?: string
  cols: 2 | 3
}) {
  return (
    <fieldset aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="mb-8 font-display text-2xl font-light tracking-tight sm:text-3xl">{legend}</legend>
      <div className={`grid gap-3 ${cols === 3 ? 'grid-cols-2 sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
        {options.map(([v, label, desc]) => {
          const checked = value === v
          return (
            <label
              key={v}
              className={`relative flex cursor-pointer flex-col border px-5 py-5 transition-[border-color,background-color] duration-150 ease-out ${
                checked ? 'border-graphite bg-limestone' : 'border-hairline hover:border-mineral'
              }`}
            >
              <input type="radio" name={name} value={v} checked={checked} onChange={() => onChange(v)} className="sr-only" />
              <span className="flex items-center justify-between gap-3">
                <span className="font-display text-lg font-normal">{label}</span>
                <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${checked ? 'border-graphite' : 'border-mineral/60'}`} aria-hidden>
                  {checked && <span className="h-2 w-2 rounded-full bg-graphite" />}
                </span>
              </span>
              {desc && <span className="mt-1.5 font-sans text-sm text-mineral">{desc}</span>}
            </label>
          )
        })}
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-3 font-sans text-sm text-red-800">
          {error}
        </p>
      )}
    </fieldset>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  autoComplete,
  hint,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  error?: string
  type?: string
  autoComplete?: string
  hint?: string
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-sans text-sm font-medium">{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error || hint ? `${id}-msg` : undefined}
        className={`h-12 w-full border bg-transparent px-4 font-sans text-[15px] outline-none transition-[border-color] duration-150 ease-out focus:border-graphite ${error ? 'border-red-800' : 'border-hairline'}`}
      />
      {(error || hint) && (
        <p id={`${id}-msg`} className={`mt-1.5 font-sans text-xs ${error ? 'text-red-800' : 'text-mineral'}`}>
          {error ?? hint}
        </p>
      )}
    </div>
  )
}

function Outcome({ tone, title, body, action }: { tone: 'ok' | 'warn'; title: string; body: string; action: React.ReactNode }) {
  return (
    <div className="border-t border-graphite pt-10" role={tone === 'warn' ? 'alert' : 'status'}>
      <span className={`flex h-10 w-10 items-center justify-center rounded-full border ${tone === 'ok' ? 'border-graphite' : 'border-red-800 text-red-800'}`}>
        {tone === 'ok' ? <Check className="h-5 w-5" aria-hidden /> : <AlertCircle className="h-5 w-5" aria-hidden />}
      </span>
      <h2 className="mt-6 font-display text-3xl font-light tracking-tight">{title}</h2>
      <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-ink-soft">{body}</p>
      <div className="mt-10">{action}</div>
    </div>
  )
}

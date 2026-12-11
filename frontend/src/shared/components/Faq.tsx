import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'

export const FAQ = [
  {
    q: 'What types of work do you carry out?',
    a: 'We provide heating, ventilation and air-conditioning services, commercial and domestic refrigeration, and technical maintenance. This covers installation, repair, servicing, planned maintenance and technical assessments for residential and commercial properties.',
  },
  {
    q: 'How do I request a quotation?',
    a: 'Use the enquiry form to tell us whether the property is residential or commercial, the service you need and a short description of the requirement. Photographs of the equipment or space help us understand it. We review each enquiry and contact you to discuss next steps.',
  },
  {
    q: 'Do you need to visit the site before quoting?',
    a: 'For many installations and larger projects a site assessment is needed to quote accurately, because access, existing equipment and electrical supply all affect the scope. For straightforward servicing we may be able to advise from the details you send.',
  },
  {
    q: 'How often should air-conditioning or refrigeration equipment be serviced?',
    a: 'It depends on the equipment, how heavily it is used and the manufacturer’s guidance. Commercial refrigeration and high-use systems usually need more frequent attention than a lightly used home unit. We can recommend a schedule after seeing the system.',
  },
  {
    q: 'Can you work on equipment you did not install?',
    a: 'Often, yes. Tell us the make, model and age of the equipment if you know them, and describe the fault or the service needed. We will confirm whether we can help once we understand the system.',
  },
  {
    q: 'What should I include in an enquiry?',
    a: 'The location of the property, the type of space, the equipment involved, what is happening (or what you would like to achieve) and any timing requirements. Photographs of the unit, its rating plate and the surrounding space are especially useful.',
  },
]

export function Faq({ items = FAQ }: { items?: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="border-b border-hairline">
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <div key={it.q} className="border-t border-hairline">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-start justify-between gap-6 py-6 text-left"
              >
                <span className="font-display text-lg font-normal tracking-tight sm:text-xl">{it.q}</span>
                <Plus className={`mt-1 h-5 w-5 shrink-0 text-mineral transition-transform duration-200 ease-out ${isOpen ? 'rotate-45' : ''}`} aria-hidden />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-6 font-sans text-[15px] leading-relaxed text-ink-soft">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

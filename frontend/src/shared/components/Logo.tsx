import React from 'react'
import { COMPANY } from '../site'

/**
 * Renders the supplied company logo, unaltered, once COMPANY.logoSrc is set.
 * Until then it shows a clearly marked placeholder slot — never a redrawn logo.
 */
export function Logo({ tone = 'dark', onClick }: { tone?: 'dark' | 'light'; onClick?: () => void }) {
  const text = tone === 'dark' ? 'text-graphite' : 'text-ivory'
  const border = tone === 'dark' ? 'border-mineral/60' : 'border-stone/60'
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${COMPANY.legalName} — home`}
      className="flex shrink-0 items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
    >
      {COMPANY.logoSrc ? (
        <img src={COMPANY.logoSrc} alt={COMPANY.legalName} className="h-9 w-auto" />
      ) : (
        <>
          <span
            title="Placeholder — the supplied original logo will be placed here unchanged"
            className={`flex h-9 w-9 items-center justify-center border border-dashed ${border} font-sans text-[8px] font-medium uppercase leading-none tracking-wide ${text} opacity-80`}
          >
            Logo
          </span>
          <span className={`font-display text-[15px] font-medium tracking-tight ${text} whitespace-nowrap`}>
            Empowered Technologies
          </span>
        </>
      )}
    </button>
  )
}

import React from 'react'

/**
 * Empowered Technologies brand lockup.
 * The original blue/orange identity is retained; typography and spacing are
 * refined to sit comfortably within the site's restrained limestone/graphite UI.
 */
export function Logo({ tone = 'dark', onClick }: { tone?: 'dark' | 'light'; onClick?: () => void }) {
  const src = tone === 'light'
    ? '/images/empowered-technologies-logo-light.svg'
    : '/images/empowered-technologies-logo.svg'

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Empowered Technologies Limited — home"
      className="flex shrink-0 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
    >
      <img
        src={src}
        alt="Empowered Technologies — HVAC, Refrigeration, Maintenance"
        className="h-10 w-auto max-w-[min(48vw,230px)] object-contain sm:h-11 sm:max-w-[250px]"
        width="900"
        height="210"
      />
    </button>
  )
}

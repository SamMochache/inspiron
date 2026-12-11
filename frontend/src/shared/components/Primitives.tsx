import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

const EASE = [0.23, 1, 0.32, 1] as const

/** Content width + architectural side margins, shared by every section. */
export function Container({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>
}

/** Elegant numerical section marker: "02 — Pathways" sitting on a hairline. */
export function Marker({ n, label, tone = 'dark' }: { n: string; label: string; tone?: 'dark' | 'light' }) {
  const c = tone === 'dark' ? 'text-mineral border-hairline' : 'text-stone border-white/15'
  return (
    <div className={`flex items-baseline gap-4 border-t pt-4 font-sans text-xs tracking-wide ${c}`}>
      <span className="font-display tabular-nums">{n}</span>
      <span>{label}</span>
    </div>
  )
}

export function Heading({
  as: Tag = 'h2',
  children,
  className = '',
  size = 'lg',
}: {
  as?: 'h1' | 'h2' | 'h3'
  children: React.ReactNode
  className?: string
  size?: 'xl' | 'lg' | 'md' | 'sm'
}) {
  const s = {
    xl: 'text-[40px] leading-[1.05] sm:text-6xl lg:text-[84px] lg:leading-[1.02] tracking-[-0.03em] font-light',
    lg: 'text-[32px] leading-[1.1] sm:text-5xl lg:text-[56px] tracking-[-0.025em] font-light',
    md: 'text-2xl leading-tight sm:text-3xl tracking-[-0.02em] font-normal',
    sm: 'text-lg leading-snug sm:text-xl tracking-[-0.01em] font-medium',
  }[size]
  return <Tag className={`font-display text-balance ${s} ${className}`}>{children}</Tag>
}

export function Button({
  children,
  onClick,
  variant = 'solid',
  tone = 'dark',
  type = 'button',
  disabled,
}: {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'solid' | 'outline'
  tone?: 'dark' | 'light'
  type?: 'button' | 'submit'
  disabled?: boolean
}) {
  const styles =
    variant === 'solid'
      ? tone === 'dark'
        ? 'bg-graphite text-porcelain hover:bg-graphite-2'
        : 'bg-porcelain text-graphite hover:bg-limestone'
      : tone === 'dark'
        ? 'border border-graphite/30 text-graphite hover:border-graphite'
        : 'border border-white/35 text-ivory hover:border-ivory'
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`group inline-flex h-12 items-center justify-center gap-3 whitespace-nowrap px-6 font-sans text-sm font-medium transition-[background-color,border-color,color] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 ${styles}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" aria-hidden />
    </button>
  )
}

export function TextLink({
  children,
  onClick,
  tone = 'dark',
  external,
  href,
}: {
  children: React.ReactNode
  onClick?: () => void
  tone?: 'dark' | 'light'
  external?: boolean
  href?: string
}) {
  const c = tone === 'dark' ? 'text-graphite border-graphite/30 hover:border-graphite' : 'text-ivory border-white/30 hover:border-ivory'
  const cls = `group inline-flex items-center gap-2 whitespace-nowrap border-b pb-1 font-sans text-sm font-medium transition-[border-color] duration-200 ease-out ${c}`
  const Icon = external ? ArrowUpRight : ArrowRight
  const inner = (
    <>
      {children}
      <Icon className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5" aria-hidden />
    </>
  )
  if (href) {
    return (
      <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className={cls}>
        {inner}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  )
}

/**
 * Photograph with the brand's treatment: slight desaturation, a slow
 * clip reveal on first view, and an honest "temporary image" caption.
 */
export function Photo({
  src,
  alt,
  className = '',
  ratio = 'aspect-[4/5]',
  caption = false,
}: {
  src: string
  alt: string
  className?: string
  ratio?: string
  caption?: boolean
}) {
  const reduce = useReducedMotion()
  return (
    <figure className={`relative overflow-hidden bg-limestone ${ratio} ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover saturate-[0.82]"
        initial={reduce ? false : { opacity: 0, scale: 1.04 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.3, ease: EASE }}
      />
      {caption && (
        <figcaption className="absolute bottom-2 left-2 bg-porcelain/90 px-2 py-1 font-sans text-[10px] font-medium text-ink-soft">
          Temporary concept image
        </figcaption>
      )}
    </figure>
  )
}

/** Fade-and-rise for a block entering view. Used sparingly. */
export function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.28, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

/** Small label marking content as demonstration-only. */
export function DemoTag({ children = 'Demonstration content' }: { children?: React.ReactNode }) {
  return (
    <span className="inline-flex items-center border border-dashed border-mineral/60 px-2 py-0.5 font-sans text-[11px] font-medium text-mineral">
      {children}
    </span>
  )
}

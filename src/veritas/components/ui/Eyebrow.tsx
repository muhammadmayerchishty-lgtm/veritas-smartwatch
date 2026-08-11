import type { ReactNode } from 'react'

interface EyebrowProps {
  children: ReactNode
  className?: string
}

/** Small mono section label with a thin brass rule. */
export function Eyebrow({ children, className = '' }: EyebrowProps) {
  return (
    <span
      className={`inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-mist ${className}`}
    >
      <span aria-hidden className="h-px w-8 bg-brass/50" />
      {children}
    </span>
  )
}

import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import { Eyebrow } from './Eyebrow'

interface SectionProps {
  id?: string
  eyebrow?: string
  title?: ReactNode
  className?: string
  /** Full-bleed section — skip the container gutter. */
  bleed?: boolean
  children: ReactNode
}

/** Semantic section shell with optional eyebrow + title. */
export function Section({ id, eyebrow, title, className = '', bleed = false, children }: SectionProps) {
  return (
    <section id={id} className={`relative ${className}`}>
      <div className={bleed ? 'w-full' : 'mx-auto w-full max-w-6xl px-6 md:px-10'}>
        {(eyebrow || title) && (
          <header className="mb-14 md:mb-20">
            {eyebrow && (
              <Reveal className="mb-6">
                <Eyebrow>{eyebrow}</Eyebrow>
              </Reveal>
            )}
            {title && (
              <Reveal delay={0.05}>
                <h2 className="max-w-3xl text-3xl leading-[1.08] font-light md:text-5xl">{title}</h2>
              </Reveal>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}

import { CONTACT } from '../../lib/content'
import { ArrowUpRight } from 'lucide-react'

const LEGAL = [
  { label: 'Privacy', href: '#' },
  { label: 'Terms', href: '#' },
  { label: 'Contact', href: '#' },
] as const

export function Footer() {
  return (
    <footer className="border-t border-line bg-carbon/60">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-display text-2xl tracking-[0.18em] text-ivory">VERITAS</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist">
              Precision. Integrity. Time. A flagship smartwatch engineered in Lahore
              for those who value the truth of the moment.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.28em] text-mist">Contact</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li className="text-mist">{CONTACT.location}</li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-ivory/85 transition-colors hover:text-brass"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="text-ivory/85 transition-colors hover:text-brass"
                >
                  {CONTACT.phone}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.28em] text-mist">Follow</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ivory/85 transition-colors hover:text-brass"
                >
                  LinkedIn <ArrowUpRight size={13} aria-hidden />
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ivory/85 transition-colors hover:text-brass"
                >
                  Instagram <ArrowUpRight size={13} aria-hidden />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-mist/80">© {new Date().getFullYear()} VERITAS by Muhammad Mayer Chishty. Concept site.</p>
          <ul className="flex items-center gap-6 text-xs text-mist/80">
            {LEGAL.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="transition-colors hover:text-ivory" aria-disabled="true">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

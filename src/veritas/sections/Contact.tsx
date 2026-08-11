import { ArrowUpRight, Briefcase, Camera, Mail, MapPin, Phone } from 'lucide-react'
import { CONTACT } from '../lib/content'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'

const CHANNELS = [
  {
    icon: MapPin,
    label: 'Studio',
    value: CONTACT.location,
    href: null as string | null,
  },
  {
    icon: Mail,
    label: 'Email',
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: CONTACT.phone,
    href: `tel:${CONTACT.phone}`,
  },
  {
    icon: Briefcase,
    label: 'LinkedIn',
    value: 'in/muhammad-mayer-chishty',
    href: CONTACT.linkedin,
  },
  {
    icon: Camera,
    label: 'Instagram',
    value: '@mayeredits1',
    href: CONTACT.instagram,
  },
]

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        <>
          Reach the <em className="font-display italic text-brass">maker.</em>
        </>
      }
      className="border-t border-line bg-carbon/30 py-24 md:py-36"
    >
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="text-lg leading-relaxed text-mist md:text-xl">
            VERITAS is a concept, but the person behind it is real. For commissions,
            collaborations or simply to talk about what a watch should be, the studio in
            Lahore answers directly.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            {[CONTACT.linkedin, CONTACT.instagram].map((href) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm text-ivory/85 transition-colors hover:border-brass/40 hover:text-ivory"
              >
                {href.includes('linkedin') ? 'LinkedIn' : 'Instagram'}
                <ArrowUpRight size={14} aria-hidden />
              </a>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {CHANNELS.map((c, i) => {
            const inner = (
              <div className="flex h-full flex-col bg-obsidian p-6 transition-colors hover:bg-carbon">
                <c.icon size={18} strokeWidth={1.5} className="text-brass" aria-hidden />
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.28em] text-mist">{c.label}</p>
                <p className="mt-2 break-words text-sm text-ivory">{c.value}</p>
              </div>
            )
            return (
              <Reveal key={c.label} delay={i * 0.05} className="h-full">
                {c.href ? (
                  <a
                    href={c.href}
                    {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="block h-full"
                  >
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </Reveal>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

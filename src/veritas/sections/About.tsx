import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'
import { Eyebrow } from '../components/ui/Eyebrow'

const PRINCIPLES = [
  { title: 'One dial, many faces', body: 'A single octagonal case hosts every VERITAS face — the instrument is fixed, the information is yours to choose.' },
  { title: 'Data stays yours', body: 'Sensing happens on the wrist. Health data is not harvested, sold or silently synced to the cloud.' },
  { title: 'No spectacle', body: 'No gradients, no glowing gimmicks. Materiality, fine borders and honest light — the product speaks quietly.' },
]

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          Designed for the ones who <em className="font-display italic text-brass">notice.</em>
        </>
      }
      className="py-24 md:py-36"
    >
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="text-lg leading-relaxed text-mist md:text-xl">
              VERITAS began with a simple question — what if a watch told you only the
              truth? Not more notifications, not more noise. A carefully measured instrument
              with an octagonal case, an architecture of sensors, and a face that shows you
              the time exactly as it is.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="mt-6">
            <p className="text-base leading-relaxed text-mist md:text-lg">
              The name is Latin for <em className="font-display italic text-ivory">truth</em>. Every
              decision — the eight facets, the crown and button, the drawn dials, the
              wellness-first sensor suite — is an argument for honesty. Designed and
              assembled in Lahore, one configuration at a time.
            </p>
          </Reveal>
          <Reveal delay={0.14} className="mt-10">
            <Eyebrow>Three principles</Eyebrow>
          </Reveal>
          <ol className="mt-6 space-y-6">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.title} delay={0.1 + i * 0.06}>
                <li className="flex gap-4 border-l-2 border-brass/30 pl-5">
                  <div>
                    <h3 className="font-display text-xl font-light text-ivory">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-mist">{p.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal>
            <figure className="rounded-2xl border border-line bg-carbon/40 p-8 md:p-10">
              <blockquote className="font-display text-2xl font-light leading-snug text-ivory">
                “We didn’t set out to build a computer for your wrist. We set out to build a
                watch that could think.”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-brass/40 bg-brass/10 font-display text-brass">
                  M
                </span>
                <span>
                  <span className="block text-sm text-ivory">Muhammad Mayer Chishty</span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-mist">
                    Founder · Lahore
                  </span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}

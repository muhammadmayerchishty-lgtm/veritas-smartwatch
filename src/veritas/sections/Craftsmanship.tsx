import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'
import { Eyebrow } from '../components/ui/Eyebrow'

const STEPS = [
  {
    n: '01',
    title: 'The octagon',
    body: 'Eight machined facets cut from a single billet of titanium. Each plane is brushed in one direction, then chamfered by hand so light falls off the edges cleanly.',
  },
  {
    n: '02',
    title: 'The crown & the button',
    body: 'A tactile crown on the right, a secondary button on the left. Every detent is tuned to click, not to be heard — a control language entirely its own.',
  },
  {
    n: '03',
    title: 'The sapphire dome',
    body: 'A gently domed crystal, grain-corrected and AR-coated, polished for three days before it ever meets the dial. It is a lens, not a lid.',
  },
  {
    n: '04',
    title: 'The dial face',
    body: 'Each face is drawn — not rendered from a template — with its own minute track, its own hands, its own logic for showing you the time.',
  },
]

export function Craftsmanship() {
  return (
    <Section
      id="craftsmanship"
      eyebrow="Craftsmanship"
      title={
        <>
          The object is <em className="font-display italic text-brass">the argument.</em>
        </>
      }
      className="border-t border-line bg-carbon/30 py-24 md:py-36"
    >
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="text-lg leading-relaxed text-mist md:text-xl">
              VERITAS is built around a deliberate silhouette: eight flat planes that catch
              the light as you turn your wrist. Nothing is watermarked or simulated. The
              bezel, the case, the crown — each is a real machined part with a reason to be.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 hidden lg:block">
            <Eyebrow>No surface without purpose</Eyebrow>
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <ol className="space-y-0">
            {STEPS.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.05}>
                <li className="grid grid-cols-[3.5rem_1fr] gap-6 border-t border-line py-8 first:border-t-0">
                  <span className="font-mono text-sm text-brass/70">{step.n}</span>
                  <div>
                    <h3 className="font-display text-2xl font-light text-ivory">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-mist">{step.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}

import { PRODUCTS } from '../data/products'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'

export function Purchase() {
  return (
    <Section id="purchase" className="border-t border-line py-24 md:py-36" bleed>
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-brass/20 bg-[radial-gradient(60%_90%_at_50%_0%,rgba(200,184,160,0.10),transparent_70%)] px-8 py-20 text-center md:px-16 md:py-28">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-brass/80">The 2026 Collection</p>
            <h2 className="mx-auto mt-6 max-w-2xl text-4xl leading-[1.05] font-light text-ivory md:text-6xl">
              The truth of the moment,
              <span className="block font-display italic text-brass">on your wrist.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-mist md:text-base">
              VERITAS is a concept house. Explore the line, build your own configuration,
              and reach out directly if the instrument speaks to you.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#customizer"
                className="inline-flex items-center rounded-full border border-brass/40 bg-brass/10 px-8 py-3 text-sm font-medium tracking-wide text-ivory transition-colors hover:bg-brass/20"
              >
                Build Your Watch
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-line px-8 py-3 text-sm font-medium tracking-wide text-ivory/85 transition-colors hover:border-ivory/40 hover:text-ivory"
              >
                Contact the Maker
              </a>
            </div>

            <div className="mx-auto mt-14 grid max-w-2xl grid-cols-3 gap-6 border-t border-line pt-8">
              {PRODUCTS.map((p) => (
                <div key={p.id}>
                  <p className="font-display text-xl font-light text-ivory">{p.price}</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-mist">{p.name}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

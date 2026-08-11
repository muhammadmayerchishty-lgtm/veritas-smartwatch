import { PRODUCTS } from '../data/products'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'
import type { VeritasProduct } from '../data/products'

function ProductCard({ product, index }: { product: VeritasProduct; index: number }) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <article className="group relative flex h-full flex-col border border-line bg-carbon/40 p-8 transition-colors duration-300 hover:border-brass/30 md:p-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-mist">{product.grade}</p>
        <h3 className="mt-4 font-display text-3xl font-light text-ivory">{product.name}</h3>
        <p className="mt-1 font-display italic text-brass">{product.tagline}</p>
        <p className="mt-5 text-sm leading-relaxed text-mist">{product.description}</p>

        <dl className="mt-8 space-y-3 border-t border-line pt-6 text-[13px]">
          {[
            ['Case', product.caseFinish],
            ['Display', product.display],
            ['Battery', product.battery],
            ['Weight', product.weight],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-4">
              <dt className="shrink-0 text-mist/80">{k}</dt>
              <dd className="text-right text-ivory/85">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex items-center justify-between pt-8">
          <p className="font-mono text-lg text-ivory">{product.price}</p>
          <a
            href="#customizer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2 text-[13px] text-ivory/85 transition-colors hover:border-brass/40 hover:text-ivory"
          >
            Build yours
          </a>
        </div>
      </article>
    </Reveal>
  )
}

export function Collection() {
  return (
    <Section id="collection" eyebrow="The Collection" title="Three instruments. One standard." className="py-24 md:py-36">
      <div className="grid gap-6 lg:grid-cols-3">
        {PRODUCTS.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
      <Reveal className="mt-10">
        <div className="flex items-center justify-between border-t border-line pt-6 text-[13px] text-mist">
          <span>Fictional concept models for the VERITAS house.</span>
          <span className="hidden font-mono tracking-widest sm:block">SPECIFICATIONS ARE CONCEPT — NOT CERTIFIED</span>
        </div>
      </Reveal>
    </Section>
  )
}

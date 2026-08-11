import { PRODUCTS } from '../data/products'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'

const ROWS = [
  { key: 'caseFinish', label: 'Case' },
  { key: 'display', label: 'Display' },
  { key: 'battery', label: 'Battery' },
  { key: 'sensors', label: 'Sensors' },
  { key: 'connectivity', label: 'Connectivity' },
  { key: 'waterResistance', label: 'Water resistance' },
  { key: 'weight', label: 'Weight' },
] as const

export function Comparison() {
  return (
    <Section
      id="comparison"
      eyebrow="Compare"
      title={
        <>
          Choose your <em className="font-display italic text-brass">standard.</em>
        </>
      }
      className="border-t border-line bg-carbon/30 py-24 md:py-36"
    >
      <Reveal>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line">
                <th className="pb-6 pr-4 font-mono text-[11px] font-normal uppercase tracking-[0.28em] text-mist">
                  Specification
                </th>
                {PRODUCTS.map((p) => (
                  <th key={p.id} className="pb-6 px-4 align-bottom">
                    <span className="block font-display text-lg font-light text-ivory">{p.name}</span>
                    <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.2em] text-brass/70">
                      {p.grade}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.key} className="border-b border-line/60 last:border-b-0">
                  <th scope="row" className="py-5 pr-4 align-top text-sm font-normal text-mist">
                    {row.label}
                  </th>
                  {PRODUCTS.map((p) => (
                    <td key={p.id} className="px-4 py-5 text-sm leading-relaxed text-ivory/85">
                      {p[row.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
      <Reveal className="mt-10">
        <p className="text-[13px] text-mist/70">
          Specifications are fictional concept data for the VERITAS house — not certified
          ratings and not medical claims.
        </p>
      </Reveal>
    </Section>
  )
}

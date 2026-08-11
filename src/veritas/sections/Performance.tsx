import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'

const METRICS = [
  { value: '5 days', label: 'Typical battery life' },
  { value: '30 min', label: 'Reach 80% on fast charge' },
  { value: '-20°C', label: 'Rated operating low' },
  { value: '10 ATM', label: 'Water resistance' },
]

export function Performance() {
  return (
    <Section
      id="performance"
      eyebrow="Performance"
      title={
        <>
          Endurance is <em className="font-display italic text-brass">measured</em>, not promised.
        </>
      }
      className="py-24 md:py-36"
    >
      <div className="grid items-end gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="text-lg leading-relaxed text-mist md:text-xl">
            A low-power architecture keeps every sensor honest without taxing the cell. Run
            all day on a charge, forget it for a weekend, and reach four-fifths of a full
            charge in the time it takes to make coffee. The watch is built to be worn, not
            watched for its own battery.
          </p>
          <p className="mt-6 text-sm leading-relaxed text-mist/80">
            Cold-rated down to minus twenty degrees and sealed to ten atmospheres, VERITAS
            stays truthful from the summit to the sea.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
          {METRICS.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.06}>
              <div className="bg-obsidian p-8">
                <p className="font-display text-4xl font-light text-ivory md:text-5xl">{m.value}</p>
                <p className="mt-2 text-[13px] text-mist">{m.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

import { Activity, Bluetooth, Cpu, Moon, Shield, Thermometer } from 'lucide-react'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'

const MODULES = [
  {
    icon: Activity,
    name: 'Optical pulse array',
    body: 'Multi-wavelength sensors sample your heart every second, tuned for dark skin and bright workouts alike.',
  },
  {
    icon: Cpu,
    name: 'Six-axis motion core',
    body: 'Accelerometer and gyroscope count every step, stride and recovery window — with no workout preselected.',
  },
  {
    icon: Thermometer,
    name: 'Environmental suite',
    body: 'Temperature, humidity and a barometric altimeter read the world around you as you move through it.',
  },
  {
    icon: Moon,
    name: 'Overnight sensing',
    body: 'A low-power sleep engine maps your stages through the night and scores recovery by morning.',
  },
  {
    icon: Shield,
    name: 'Safety layer',
    body: 'A fall detector and a hold-to-call emergency flow that are always opt-in, always yours to disarm.',
  },
  {
    icon: Bluetooth,
    name: 'Private link',
    body: 'Calls, messages, maps and payments mirror to your watch over a connection that harvests nothing.',
  },
]

export function Technology() {
  return (
    <Section
      id="technology"
      eyebrow="Technology"
      title={
        <>
          Sensors that <em className="font-display italic text-brass">listen quietly.</em>
        </>
      }
      className="py-24 md:py-36"
    >
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {MODULES.map((m, i) => (
          <Reveal key={m.name} delay={(i % 3) * 0.06}>
            <div className="group h-full bg-obsidian p-8 transition-colors duration-300 hover:bg-carbon">
              <m.icon size={20} strokeWidth={1.5} className="text-brass" aria-hidden />
              <h3 className="mt-6 font-display text-xl font-light text-ivory">{m.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{m.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-8">
        <p className="text-[13px] text-mist/70">
          All health features are for general wellness and fitness — they are not medical
          devices and do not diagnose, treat or prevent any condition.
        </p>
      </Reveal>
    </Section>
  )
}

import { useEffect, useState } from 'react'
import { Section } from '../components/ui/Section'
import { Reveal } from '../components/ui/Reveal'

const pad = (n: number) => String(n).padStart(2, '0')

function LiveTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  const hh = now.getHours() % 12 || 12
  const mm = pad(now.getMinutes())
  const ss = pad(now.getSeconds())
  return (
    <div className="flex items-baseline gap-2 font-mono text-ivory">
      <span className="text-6xl md:text-8xl">
        {hh}:{mm}
      </span>
      <span className="text-2xl text-brass md:text-3xl">{ss}</span>
    </div>
  )
}

const DISPLAY_SPECS = [
  { value: '42mm', label: 'AMOLED panel, grain-corrected under sapphire' },
  { value: '3000 nits', label: 'Peak brightness, readable in full sun' },
  { value: '120 Hz', label: 'Fluid motion for time and data' },
  { value: 'Always-on', label: 'The dial never truly sleeps' },
]

export function Display() {
  return (
    <Section
      id="display"
      eyebrow="The Display"
      title={
        <>
          A glass that <em className="font-display italic text-brass">tells the truth.</em>
        </>
      }
      className="border-t border-line bg-carbon/30 py-24 md:py-36"
    >
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* live clock mockup */}
        <Reveal>
          <div className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center rounded-[2.4rem] border border-line bg-obsidian shadow-[0_0_80px_rgba(200,184,160,0.08)]">
            <div className="absolute inset-5 rounded-[1.8rem] bg-[radial-gradient(circle_at_50%_35%,#1a1a1d,#0d0d0f)]" />
            <div className="relative flex flex-col items-center">
              <LiveTime />
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.3em] text-mist">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).toUpperCase()}
              </p>
              <div className="mt-6 flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-brass/70">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-brass" />
                VERITAS · PRECISION
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-lg leading-relaxed text-mist md:text-xl">
              Every hour is drawn at full brightness on a sapphire-clad AMOLED panel. No
              ghosting, no glare — just the time, exactly as it is. The dial is tuned for
              daylight and for 2 a.m. alike.
            </p>
          </Reveal>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2">
            {DISPLAY_SPECS.map((spec, i) => (
              <Reveal key={spec.label} delay={0.05 + i * 0.05}>
                <div className="border-t border-line pt-4">
                  <dt className="sr-only">{spec.label}</dt>
                  <dd className="font-display text-3xl font-light text-ivory">{spec.value}</dd>
                  <p className="mt-1 text-[13px] text-mist">{spec.label}</p>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}

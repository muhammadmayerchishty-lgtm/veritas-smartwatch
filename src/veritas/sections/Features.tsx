import { Suspense, lazy, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { FEATURES } from '../data/features'
import { Eyebrow } from '../components/ui/Eyebrow'
import { Reveal } from '../components/ui/Reveal'
import type { VeritasFeature } from '../data/features'

const FeaturesScene = lazy(() => import('../components/three/scenes/FeaturesScene'))

function FeaturePanel({ feature, align }: { feature: VeritasFeature; align: 'left' | 'right' }) {
  return (
    <div className={`flex h-full items-center px-6 md:px-10 ${align === 'left' ? 'justify-start' : 'justify-end'}`}>
      <div className={`max-w-sm ${align === 'left' ? 'text-left' : 'text-right'}`}>
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-brass/80">{feature.system}</p>
        <h3 className="mt-3 font-display text-4xl font-light leading-tight text-ivory md:text-5xl">
          {feature.name}
        </h3>
        <p className="mt-2 font-display italic text-brass">{feature.tagline}</p>
        <p className="mt-5 text-sm leading-relaxed text-mist md:text-base">{feature.description}</p>
      </div>
    </div>
  )
}

export function Features() {
  const sectionRef = useRef<HTMLDivElement>(null)

  return (
    <section id="features" className="border-t border-line">
      {/* section heading scrolls away, then the film pins */}
      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center md:px-10 md:py-36">
        <Reveal className="mb-6">
          <Eyebrow>Featured Technology</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-3xl text-3xl leading-[1.08] font-light text-ivory md:text-5xl">
            Engineered around <em className="font-display italic text-brass">the truth of the moment.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 text-sm text-mist md:text-base">Keep scrolling — the watch tells the story.</p>
        </Reveal>
      </div>

      {/* sticky 3D product film */}
      <div ref={sectionRef} className="relative h-[800vh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-obsidian/70 via-transparent to-obsidian/70" />
          <Suspense fallback={null}>
            <Canvas
              dpr={[1, 2]}
              camera={{ position: [0, 0.3, 7.4], fov: 35 }}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            >
              <FeaturesScene sectionRef={sectionRef} />
            </Canvas>
          </Suspense>
        </div>

        {FEATURES.map((feature, i) => (
          <div
            key={feature.id}
            className="absolute inset-x-0"
            style={{ top: `${i * 100}vh`, height: '100svh' }}
          >
            <FeaturePanel feature={feature} align={i % 2 === 0 ? 'left' : 'right'} />
          </div>
        ))}
      </div>
    </section>
  )
}

import { Suspense, lazy, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { Eyebrow } from '../components/ui/Eyebrow'
import { MaskText } from '../components/ui/MaskText'
import { MagneticButton } from '../components/ui/MagneticButton'
import { usePrefersReducedMotion } from '../components/ui/usePrefersReducedMotion'

const HeroScene = lazy(() => import('../components/three/scenes/HeroScene'))

function IntroOverlay() {
  const reduce = usePrefersReducedMotion()
  if (reduce) return null
  return (
    <motion.div
      aria-hidden
      className="absolute inset-0 z-30 flex items-center justify-center bg-obsidian"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 1.1, delay: 1.7, ease: 'easeInOut' }}
      style={{ pointerEvents: 'none' }}
    >
      <motion.span
        initial={{ opacity: 0, letterSpacing: '0.7em' }}
        animate={{ opacity: 1, letterSpacing: '0.24em' }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-2xl text-ivory md:text-4xl"
      >
        VERITAS
      </motion.span>
    </motion.div>
  )
}

function HeroFallback() {
  return (
    <div className="flex h-full items-center justify-center" aria-label="Loading the watch">
      <span className="h-1.5 w-24 overflow-hidden rounded-full bg-carbon">
        <span className="block h-full w-1/2 animate-pulse rounded-full bg-brass/60" />
      </span>
    </div>
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduce = usePrefersReducedMotion()

  // The first ~26vh of scroll fades the copy out so the wearing sequence owns the frame.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const copyOpacity = useTransform(scrollYProgress, [0, 0.22], [1, reduce ? 1 : 0])
  const copyY = useTransform(scrollYProgress, [0, 0.22], [0, -40])

  return (
    <section id="hero" ref={sectionRef} className="relative h-[220vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* ambient backdrop */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(58% 46% at 50% 58%, rgba(200,184,160,0.07), transparent 70%), radial-gradient(40% 30% at 50% 18%, rgba(255,255,255,0.03), transparent 70%)',
          }}
        />

        {/* 3D watch */}
        <div className="absolute inset-0">
          <Suspense fallback={<HeroFallback />}>
            <Canvas
              dpr={[1, 2]}
              camera={{ position: [0, 0.45, 7.6], fov: 35 }}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            >
              <HeroScene sectionRef={sectionRef} />
            </Canvas>
          </Suspense>
        </div>

        {/* copy layer — slides up and away as the wearing sequence begins */}
        <motion.div
          style={{ opacity: copyOpacity, y: copyY }}
          className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col justify-between px-6 pb-8 pt-20 md:px-10"
        >
          <header className="text-center">
            <div className="mb-6 flex justify-center">
              <Eyebrow>The 2026 Collection</Eyebrow>
            </div>
            <h1 className="font-display text-5xl leading-[0.95] text-ivory md:text-[6.5rem]">
              <MaskText delay={0.9}>Precision.</MaskText>
              <MaskText delay={1.05}>Integrity.</MaskText>
              <MaskText delay={1.2} className="italic text-brass">
                Time.
              </MaskText>
            </h1>
          </header>

          <footer className="flex flex-col items-center gap-8">
            <p className="max-w-md text-center text-sm leading-relaxed text-mist md:text-base">
              A flagship smartwatch built on an octagonal titanium case, sapphire
              glass and an architecture of sensors — engineered for those who value
              the truth of the moment.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <MagneticButton>
                <a
                  href="#collection"
                  className="group inline-flex items-center gap-3 rounded-full border border-brass/40 bg-brass/10 px-7 py-3 text-sm font-medium tracking-wide text-ivory transition-colors hover:bg-brass/20"
                >
                  Explore VERITAS
                  <span className="inline-block h-4 w-px bg-brass/50 transition-transform group-hover:rotate-12" aria-hidden />
                </a>
              </MagneticButton>
              <MagneticButton strength={0.25}>
                <a
                  href="#customizer"
                  className="inline-flex items-center rounded-full border border-line px-7 py-3 text-sm font-medium tracking-wide text-ivory/80 transition-colors hover:border-ivory/40 hover:text-ivory"
                >
                  Build Your Watch
                </a>
              </MagneticButton>
            </div>
            <a href="#collection" className="flex flex-col items-center gap-2 text-mist" aria-label="Scroll to collection">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
              <ArrowDown size={14} className="animate-bounce" aria-hidden />
            </a>
          </footer>
        </motion.div>

        <IntroOverlay />
      </div>
    </section>
  )
}

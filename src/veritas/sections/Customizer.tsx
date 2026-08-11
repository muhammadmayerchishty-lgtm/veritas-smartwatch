import { Suspense, lazy, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Check } from 'lucide-react'
import { useConfigStore } from '../store/useConfigStore'
import type { AccentColor, CaseFinish } from '../store/useConfigStore'
import { ACCENTS, CASE_FINISHES, CUSTOMIZER_BASE_PRICE, STRAPS, WATCH_FACES, accentById, finishById, strapById } from '../lib/content'
import { Eyebrow } from '../components/ui/Eyebrow'
import { Reveal } from '../components/ui/Reveal'

const CustomizerScene = lazy(() => import('../components/three/scenes/CustomizerScene'))

const FINISH_SWATCH: Record<CaseFinish, string> = {
  obsidian: 'bg-[#1b1b1e]',
  titanium: 'bg-[#8b8d92]',
  silver: 'bg-[#d7d9dd]',
  graphite: 'bg-[#3a3a3f]',
}

function SwatchButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm transition-colors ${
        active ? 'border-brass/60 bg-brass/10 text-ivory' : 'border-line bg-carbon/50 text-mist hover:border-line hover:text-ivory'
      }`}
    >
      {children}
    </button>
  )
}

function GroupLabel({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.28em] text-mist">{children}</h3>
}

export function Customizer() {
  const caseFinish = useConfigStore((s) => s.caseFinish)
  const strap = useConfigStore((s) => s.strap)
  const face = useConfigStore((s) => s.face)
  const accent = useConfigStore((s) => s.accent)
  const setCaseFinish = useConfigStore((s) => s.setCaseFinish)
  const setStrap = useConfigStore((s) => s.setStrap)
  const setFace = useConfigStore((s) => s.setFace)
  const setAccent = useConfigStore((s) => s.setAccent)

  const [added, setAdded] = useState(false)
  const price = useMemo(
    () => CUSTOMIZER_BASE_PRICE + finishById(caseFinish).price + strapById(strap).price,
    [caseFinish, strap]
  )

  return (
    <section id="customizer" className="relative overflow-hidden border-t border-line py-24 md:py-36">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <header className="mb-12 max-w-3xl md:mb-16">
          <Reveal className="mb-6">
            <Eyebrow>Build Your VERITAS</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-3xl leading-[1.08] font-light text-ivory md:text-5xl">
              Make it <em className="font-display italic text-brass">yours.</em>
            </h2>
          </Reveal>
        </header>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* 3D viewport */}
          <Reveal className="order-1 lg:order-none">
            <div className="relative h-[420px] overflow-hidden rounded-2xl border border-line bg-carbon/40 sm:h-[520px] lg:h-full lg:min-h-[640px]">
              <Suspense fallback={null}>
                <Canvas
                  dpr={[1, 2]}
                  camera={{ position: [0, 0.3, 4.6], fov: 38 }}
                  gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
                >
                  <CustomizerScene />
                </Canvas>
              </Suspense>
              <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-line bg-obsidian/70 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-mist backdrop-blur">
                Drag to rotate · Scroll to zoom
              </div>
            </div>
          </Reveal>

          {/* config UI */}
          <div className="flex flex-col gap-8">
            <Reveal>
              <GroupLabel>Case Finish</GroupLabel>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {CASE_FINISHES.map((f) => (
                  <SwatchButton key={f.id} active={caseFinish === f.id} onClick={() => setCaseFinish(f.id)}>
                    <span className={`h-7 w-7 shrink-0 rounded-full border border-line ${FINISH_SWATCH[f.id]}`} aria-hidden />
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{f.name}</span>
                      <span className="block text-xs text-mist">+{f.price}</span>
                    </span>
                  </SwatchButton>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <GroupLabel>Strap</GroupLabel>
              <div className="grid gap-3 sm:grid-cols-2">
                {STRAPS.map((s) => (
                  <SwatchButton key={s.id} active={strap === s.id} onClick={() => setStrap(s.id)}>
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{s.name}</span>
                      <span className="block truncate text-xs text-mist">{s.description}</span>
                    </span>
                  </SwatchButton>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <GroupLabel>Watch Face</GroupLabel>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {WATCH_FACES.map((wf) => (
                  <SwatchButton key={wf.id} active={face === wf.id} onClick={() => setFace(wf.id)}>
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{wf.name}</span>
                    </span>
                  </SwatchButton>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <GroupLabel>Accent Metal</GroupLabel>
              <div className="flex flex-wrap gap-3">
                {ACCENTS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setAccent(a.id as AccentColor)}
                    aria-pressed={accent === a.id}
                    aria-label={a.name}
                    title={a.name}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
                      accent === a.id ? 'border-ivory' : 'border-line hover:border-ivory/40'
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-obsidian ${
                        accent === a.id ? '' : 'invisible'
                      }`}
                      style={{ backgroundColor: a.hex }}
                      aria-hidden
                    >
                      <Check size={13} strokeWidth={3} />
                    </span>
                  </button>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-2xl border border-line bg-carbon/40 p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-mist">Your configuration</p>
                    <p className="mt-2 font-display text-3xl font-light text-ivory">USD {price.toLocaleString()}</p>
                    <p className="mt-1 text-[13px] text-mist">
                      {finishById(caseFinish).name} · {strapById(strap).name} ·{' '}
                      {WATCH_FACES.find((f) => f.id === face)?.name} · {accentById(accent).name}
                    </p>
                  </div>
                  <p className="font-mono text-[11px] text-mist/70">Base from {CUSTOMIZER_BASE_PRICE}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setAdded((v) => !v)}
                  className={`mt-6 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-medium tracking-wide transition-colors ${
                    added
                      ? 'border border-brass/60 bg-brass/15 text-brass'
                      : 'border border-brass/40 bg-brass/10 text-ivory hover:bg-brass/20'
                  }`}
                >
                  {added ? (
                    <>
                      <Check size={16} aria-hidden /> Added to your collection
                    </>
                  ) : (
                    'Add to Collection'
                  )}
                </button>
                <p className="mt-3 text-center text-xs text-mist/70">
                  Demo flow on a concept site — nothing is sold or stored.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

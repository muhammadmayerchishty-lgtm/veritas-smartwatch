import { useConfigStore } from '../../../store/useConfigStore'
import type { AccentColor, CaseFinish, StrapType, WatchFace } from '../../../store/useConfigStore'
import { accentById } from '../../../lib/content'
import { useFinishMaterial } from './useFinishMaterial'
import { Case } from './Case'
import { Bezel } from './Bezel'
import { Glass } from './Glass'
import { Face } from './Face'
import { Crown } from './Crown'
import { Strap } from './Strap'

export interface WatchConfig {
  caseFinish?: CaseFinish
  strap?: StrapType
  face?: WatchFace
  accent?: AccentColor
}

interface WatchModelProps {
  /** Redraw the watch face every second so the clock runs live. */
  live?: boolean
  /** Optional config override — lets non-customizer scenes drive the watch. */
  config?: WatchConfig
}

/** The complete octagonal VERITAS watch. Reads the config store (or an override). */
export function WatchModel({ live = false, config }: WatchModelProps) {
  const store = {
    caseFinish: useConfigStore((s) => s.caseFinish),
    strap: useConfigStore((s) => s.strap),
    face: useConfigStore((s) => s.face),
    accent: useConfigStore((s) => s.accent),
  }
  const caseFinish = config?.caseFinish ?? store.caseFinish
  const strap = config?.strap ?? store.strap
  const face = config?.face ?? store.face
  const accent = config?.accent ?? store.accent

  const finishMaterial = useFinishMaterial(caseFinish)
  const accentHex = accentById(accent).hex

  return (
    <group>
      <Case material={finishMaterial} />
      <Bezel />
      <Face face={face} accent={accentHex} live={live} />
      <Glass />
      <Crown />
      <Strap type={strap} side="top" />
      <Strap type={strap} side="bottom" />
    </group>
  )
}

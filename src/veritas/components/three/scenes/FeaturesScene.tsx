import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { useScroll } from 'framer-motion'
import * as THREE from 'three'
import type { RefObject } from 'react'
import { WatchModel } from '../watch/WatchModel'
import { StudioLights } from '../shared/StudioLights'
import { FEATURES } from '../../../data/features'
import type { AccentColor, WatchFace } from '../../../store/useConfigStore'
import { usePrefersReducedMotion } from '../../ui/usePrefersReducedMotion'

interface FeaturesSceneProps {
  sectionRef: RefObject<HTMLElement | null>
}

const FEATURE_LOOK: { face: WatchFace; accent: AccentColor }[] = [
  { face: 'chronograph', accent: 'brass' },
  { face: 'minimal', accent: 'brass' },
  { face: 'chronograph', accent: 'platinum' },
  { face: 'minimal', accent: 'rose' },
  { face: 'precision', accent: 'slate' },
  { face: 'cosmos', accent: 'slate' },
  { face: 'minimal', accent: 'platinum' },
  { face: 'precision', accent: 'brass' },
]

/** Camera pose per feature panel — the watch drifts as the story scrolls. */
const POSES: { pos: [number, number, number]; look: [number, number, number] }[] = [
  { pos: [1.5, 0.4, 6.8], look: [0, 0, 0] },
  { pos: [0, 0.5, 6.6], look: [0.1, 0, 0] },
  { pos: [-1.4, 0.3, 6.9], look: [0.05, -0.1, 0] },
  { pos: [0.2, -0.3, 6.4], look: [0.24, 0.05, 0] },
  { pos: [-0.8, 0.6, 6.6], look: [0.08, -0.05, 0] },
  { pos: [1.1, 0.1, 6.9], look: [0.16, 0.1, 0] },
  { pos: [0, 0.35, 6.5], look: [0.06, 0, 0] },
  { pos: [-1.2, 0.45, 6.8], look: [0.1, -0.12, 0] },
]

const COUNT = FEATURES.length

/**
 * Sticky scroll "product film": the watch rotates and drifts between poses and
 * swaps its face/accent as the visitor scrolls through each feature.
 */
export default function FeaturesScene({ sectionRef }: FeaturesSceneProps) {
  const group = useRef<THREE.Group>(null)
  const reduce = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const camPos = useRef(new THREE.Vector3(0, 0.3, 3.4))
  const camLook = useRef(new THREE.Vector3(0, 0, 0.1))
  const [idx, setIdx] = useState(0)
  const idxRef = useRef(0)

  useFrame((state, delta) => {
    if (!group.current) return
    const progress = reduce ? 0 : Math.min(Math.max(scrollYProgress.get(), 0), 1)
    const cur = Math.min(Math.floor(progress * COUNT), COUNT - 1)
    if (cur !== idxRef.current) {
      idxRef.current = cur
      setIdx(cur)
    }

    const local = progress * COUNT - cur
    const from = POSES[cur]
    const to = POSES[Math.min(cur + 1, COUNT - 1)]
    const p = THREE.MathUtils.smoothstep(local, 0, 1)
    const ease = p * p * (3 - 2 * p)

    camPos.current.set(
      THREE.MathUtils.lerp(from.pos[0], to.pos[0], ease),
      THREE.MathUtils.lerp(from.pos[1], to.pos[1], ease),
      THREE.MathUtils.lerp(from.pos[2], to.pos[2], ease)
    )
    camLook.current.set(
      THREE.MathUtils.lerp(from.look[0], to.look[0], ease),
      THREE.MathUtils.lerp(from.look[1], to.look[1], ease),
      THREE.MathUtils.lerp(from.look[2], to.look[2], ease)
    )

    state.camera.position.lerp(camPos.current, Math.min(1, delta * 3.5))
    state.camera.lookAt(camLook.current.x, camLook.current.y, camLook.current.z)

    group.current.rotation.y = -progress * Math.PI * 1.2
    group.current.rotation.x = 0.05
  })

  const config = FEATURE_LOOK[idx]

  return (
    <group ref={group}>
      <WatchModel config={config} />
      <StudioLights />
    </group>
  )
}

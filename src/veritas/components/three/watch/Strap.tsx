import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { STRAP_MATERIALS } from './materials'
import type { StrapType } from '../../../store/useConfigStore'

interface StrapProps {
  type: StrapType
  side: 'top' | 'bottom'
}

// The worn silhouette — the band forms a continuous loop around the wrist line,
// its tips tucking behind the case so the ends stay out of frame.
const CURVES = {
  top: [
    [0, 0.9, 0.05],
    [0, 0.5, 0.32],
    [0, 0.12, 0.05],
    [0, -0.12, -0.45],
  ],
  bottom: [
    [0, -0.9, 0.05],
    [0, -0.55, 0.3],
    [0, -0.7, 0],
    [0, -0.72, -0.45],
  ],
} as const

/** Curved strap band that drapes from the case and tucks behind it. */
export function Strap({ type, side }: StrapProps) {
  const { geometry, end } = useMemo(() => buildStrapGeometry(side), [side])
  const tip = useMemo(buildStrapTip, [])
  const material = useMemo(() => STRAP_MATERIALS[type](), [type])

  useEffect(
    () => () => {
      geometry.dispose()
      tip.dispose()
      material.dispose()
    },
    [geometry, tip, material]
  )

  return (
    <group>
      {/* band — flattened oval cross-section reads like a woven band */}
      <mesh geometry={geometry} material={material} scale={[1.18, 1, 0.7]} />
      {/* rounded tip cap closes the open tube end */}
      <mesh geometry={tip} material={material} position={end} scale={[1.18, 1, 0.7]} />
    </group>
  )
}

function buildStrapGeometry(side: 'top' | 'bottom') {
  const pts = CURVES[side].map((p) => new THREE.Vector3(p[0], p[1], p[2]))
  const geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.11, 14, false)
  return { geometry, end: pts[3].clone() }
}

function buildStrapTip() {
  return new THREE.SphereGeometry(0.11, 16, 12)
}

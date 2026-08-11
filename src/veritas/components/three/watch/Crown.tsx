import { useEffect, useMemo } from 'react'
import { createBrushedTitanium } from './materials'

/** The VERITAS control crown (right) and secondary button (left). */
export function Crown() {
  const material = useMemo(createBrushedTitanium, [])

  useEffect(
    () => () => {
      material.dispose()
    },
    [material]
  )

  return (
    <group>
      {/* crown barrel, along X */}
      <mesh material={material} position={[0.97, 0, 0.06]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.055, 0.055, 0.16, 24]} />
      </mesh>
      {/* crown cap */}
      <mesh material={material} position={[1.07, 0, 0.06]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.068, 0.068, 0.035, 24]} />
      </mesh>
      {/* secondary button, left */}
      <mesh material={material} position={[-0.97, 0, -0.05]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.035, 0.035, 0.1, 16]} />
      </mesh>
    </group>
  )
}

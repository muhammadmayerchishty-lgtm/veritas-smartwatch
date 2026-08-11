import { useEffect, useMemo } from 'react'
import { createSapphireGlass } from './materials'

/** Gently domed sapphire glass lens. */
export function Glass() {
  const material = useMemo(createSapphireGlass, [])

  useEffect(
    () => () => {
      material.dispose()
    },
    [material]
  )

  return (
    <mesh material={material} position={[0, 0, 0.3]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.16, 1]}>
      <sphereGeometry args={[0.76, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
    </mesh>
  )
}

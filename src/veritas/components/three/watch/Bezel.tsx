import { useEffect, useMemo } from 'react'
import { octagonRingGeometry } from './octagon'
import { createBrushedTitanium } from './materials'

/** Machined octagonal bezel ring in brushed titanium. */
export function Bezel() {
  const geometry = useMemo(() => octagonRingGeometry(0.99, 0.82, 0.05), [])
  const material = useMemo(createBrushedTitanium, [])

  useEffect(
    () => () => {
      geometry.dispose()
      material.dispose()
    },
    [geometry, material]
  )

  return <mesh geometry={geometry} material={material} position={[0, 0, 0.27]} />
}

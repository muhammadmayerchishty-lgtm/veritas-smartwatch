import type { MeshStandardMaterial } from 'three'

interface CaseProps {
  material: MeshStandardMaterial
}

/** Octagonal titanium case: back plate, main band and a faceted chamfered top. */
export function Case({ material }: CaseProps) {
  return (
    <group>
      {/* back plate */}
      <mesh material={material} position={[0, 0, -0.2]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.86, 0.86, 0.06, 8]} />
      </mesh>
      {/* main band */}
      <mesh material={material} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.95, 0.95, 0.3, 8]} />
      </mesh>
      {/* faceted chamfer to the bezel */}
      <mesh material={material} position={[0, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.8, 0.95, 0.1, 8]} />
      </mesh>
    </group>
  )
}

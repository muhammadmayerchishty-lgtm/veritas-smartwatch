import { OrbitControls, ContactShadows } from '@react-three/drei'
import { WatchModel } from '../watch/WatchModel'
import { StudioLights } from '../shared/StudioLights'

/** Interactive 3D for "Build Your VERITAS" — rotate, inspect, zoom with inertia. */
export default function CustomizerScene() {
  return (
    <>
      <WatchModel live />
      <StudioLights />
      <ContactShadows position={[0, -1.7, 0]} opacity={0.45} scale={9} blur={2.6} far={3.6} color="#000000" />
      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom
        minDistance={2.7}
        maxDistance={6.5}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI * 0.82}
      />
    </>
  )
}

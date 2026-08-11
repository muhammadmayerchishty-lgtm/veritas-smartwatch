import { Environment, Lightformer } from '@react-three/drei'

/**
 * Procedural studio lighting built from Lightformers — no external HDRI files,
 * fully offline. Gives the metal a believable soft-box reflection.
 */
export function StudioLights() {
  return (
    <>
      <directionalLight position={[4, 5, 6]} intensity={1.3} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={4} position={[0, 4, 3]} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={2.4} position={[-4, 1, -1]} scale={[3, 4, 1]} color="#dcdce0" />
        <Lightformer form="rect" intensity={2} position={[4, 1, -1]} scale={[3, 4, 1]} color="#c9c9ce" />
        <Lightformer form="ring" intensity={3} position={[0, -3, 3]} scale={2.4} />
        <Lightformer form="rect" intensity={0.5} position={[0, 0, -5]} scale={[10, 4, 1]} color="#101014" />
      </Environment>
    </>
  )
}

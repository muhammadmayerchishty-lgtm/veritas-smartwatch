import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { FACE_SIZE, drawFace } from './faceTextures'
import type { WatchFace } from '../../../store/useConfigStore'

interface FaceProps {
  face: WatchFace
  accent: string
  radius?: number
  live?: boolean
}

/** OLED watch face — a canvas texture rendered onto a disc. Self-lit, like a real screen. */
export function Face({ face, accent, radius = 0.72, live = false }: FaceProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const faceRef = useRef(face)
  const accentRef = useRef(accent)
  faceRef.current = face
  accentRef.current = accent

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = FACE_SIZE
    canvas.height = FACE_SIZE
    canvasRef.current = canvas
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 4
    return tex
  }, [])

  const draw = useMemo(
    () => () => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      drawFace(ctx, FACE_SIZE, faceRef.current, accentRef.current, new Date())
      texture.needsUpdate = true
    },
    [texture]
  )

  useEffect(() => {
    draw()
  }, [draw, face, accent])

  useEffect(() => {
    if (!live) return
    const id = window.setInterval(draw, 1000)
    return () => window.clearInterval(id)
  }, [live, draw])

  useEffect(
    () => () => {
      texture.dispose()
    },
    [texture]
  )

  return (
    <mesh position={[0, 0, 0.27]}>
      <circleGeometry args={[radius, 64]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  )
}

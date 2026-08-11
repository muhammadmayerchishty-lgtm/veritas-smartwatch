import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Group } from 'three'
import type { RefObject } from 'react'
import { WatchModel } from '../watch/WatchModel'
import { StudioLights } from '../shared/StudioLights'
import { usePrefersReducedMotion } from '../../ui/usePrefersReducedMotion'

gsap.registerPlugin(ScrollTrigger)

interface HeroSceneProps {
  sectionRef: RefObject<HTMLElement | null>
}

const EASE_OUT = (t: number) => 1 - Math.pow(1 - t, 3)

/**
 * The flagship showcase: the watch emerges from darkness, holds a slow product
 * turn, and responds to scroll (a scrubbed GSAP timeline pulls the camera back
 * and turns the watch) and cursor (gentle parallax). The face runs live on
 * Pakistan Standard Time. Pure product — no arm, no wearing sequence.
 */
export default function HeroScene({ sectionRef }: HeroSceneProps) {
  const group = useRef<Group>(null)
  const reduce = usePrefersReducedMotion()
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const camPos = useRef({ x: 0, y: 0.45, z: 7.6 })
  const pointer = useRef({ x: 0, y: 0 })

  // Cursor parallax — the watch leans toward the pointer.
  useEffect(() => {
    if (reduce) return
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce])

  // Scroll-linked showcase: as the visitor scrolls the hero out, the camera
  // glides back and the watch turns — a calm, scrubbed product drift.
  useEffect(() => {
    const el = sectionRef.current
    if (reduce || !el) return
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
      defaults: { ease: 'power2.out' },
    })
    tl.to(camPos.current, { x: 0.75, y: -0.1, z: 6.4, duration: 1 }, 0)
    tlRef.current = tl
    return () => {
      tl.scrollTrigger?.kill()
      tl.kill()
    }
  }, [reduce, sectionRef])

  useFrame((state) => {
    const o = group.current
    if (!o) return

    const t = Math.min(state.clock.elapsedTime / 2.4, 1)
    const ease = EASE_OUT(t)
    const progress = reduce ? 0 : tlRef.current ? tlRef.current.progress() : 0
    const px = pointer.current.x
    const py = pointer.current.y

    // emergence from darkness + gentle float
    o.scale.setScalar(reduce ? 1 : 0.35 + 0.65 * ease)
    o.position.y = -0.5 * (1 - ease) + Math.sin(state.clock.elapsedTime * 0.7) * 0.04 + progress * 0.08

    // rotation: slow product turn, scroll tilt, cursor parallax
    o.rotation.y = 0.3 + (reduce ? 0 : state.clock.elapsedTime * 0.05) + px * 0.12 + progress * 0.5
    o.rotation.x = 0.05 + py * 0.08 - progress * 0.1
    o.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.02

    // camera glides on the scrubbed path, nudged by the pointer
    const cam = state.camera
    cam.position.set(camPos.current.x + px * 0.15, camPos.current.y + py * 0.1, camPos.current.z)
    cam.lookAt(0, 0.05, 0)
  })

  return (
    <>
      <group ref={group}>
        <WatchModel live />
      </group>

      <StudioLights />
      {/* dark cinematic studio: warm key + brass edge-rim */}
      <spotLight position={[5, 6, 4]} angle={0.55} penumbra={0.8} intensity={60} color="#fff2e2" />
      <directionalLight position={[-6, -2, -4]} intensity={2} color="#c8b8a0" />
    </>
  )
}

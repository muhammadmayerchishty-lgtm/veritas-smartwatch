import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { CASE_FINISH_COLORS, CASE_FINISH_TARGETS, createCaseMaterial } from './materials'
import { useConfigStore } from '../../../store/useConfigStore'
import type { CaseFinish } from '../../../store/useConfigStore'

/** One case material instance that smoothly lerps toward the selected finish each frame. */
export function useFinishMaterial(override?: CaseFinish) {
  const storeFinish = useConfigStore((s) => s.caseFinish)
  const finish = override ?? storeFinish
  const material = useMemo(createCaseMaterial, [])

  const colorRef = useRef(CASE_FINISH_COLORS[finish])
  const roughRef = useRef(CASE_FINISH_TARGETS[finish].roughness)
  const metalRef = useRef(CASE_FINISH_TARGETS[finish].metalness)
  colorRef.current = CASE_FINISH_COLORS[finish]
  roughRef.current = CASE_FINISH_TARGETS[finish].roughness
  metalRef.current = CASE_FINISH_TARGETS[finish].metalness

  useFrame(() => {
    material.color.lerp(colorRef.current, 0.1)
    material.roughness = THREE.MathUtils.lerp(material.roughness, roughRef.current, 0.1)
    material.metalness = THREE.MathUtils.lerp(material.metalness, metalRef.current, 0.1)
  })

  useEffect(
    () => () => {
      material.dispose()
    },
    [material]
  )

  return material
}

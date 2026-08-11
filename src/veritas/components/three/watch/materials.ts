import * as THREE from 'three'
import type { CaseFinish } from '../../../store/useConfigStore'

/** Target color/roughness per case finish, for smooth material lerping. */
export const CASE_FINISH_TARGETS: Record<
  CaseFinish,
  { color: string; roughness: number; metalness: number }
> = {
  obsidian: { color: '#141416', roughness: 0.42, metalness: 0.85 },
  titanium: { color: '#8f9397', roughness: 0.34, metalness: 1 },
  silver: { color: '#d6d9dc', roughness: 0.18, metalness: 1 },
  graphite: { color: '#2a2b30', roughness: 0.3, metalness: 0.9 },
}

export const CASE_FINISH_COLORS: Record<CaseFinish, THREE.Color> = {
  obsidian: new THREE.Color(CASE_FINISH_TARGETS.obsidian.color),
  titanium: new THREE.Color(CASE_FINISH_TARGETS.titanium.color),
  silver: new THREE.Color(CASE_FINISH_TARGETS.silver.color),
  graphite: new THREE.Color(CASE_FINISH_TARGETS.graphite.color),
}

export function createCaseMaterial(): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({
    color: CASE_FINISH_COLORS.obsidian.clone(),
    metalness: 0.85,
    roughness: 0.42,
    envMapIntensity: 1.1,
  })
  m.flatShading = true
  return m
}

export function createBrushedTitanium(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color('#9aa0a6'),
    metalness: 1,
    roughness: 0.28,
    envMapIntensity: 1.2,
  })
}

export function createSapphireGlass(): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#0b0c0e'),
    metalness: 0,
    roughness: 0.03,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    transparent: true,
    opacity: 0.32,
    envMapIntensity: 1.6,
    side: THREE.DoubleSide,
  })
}

export function createCeramic(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color('#0e0f11'),
    metalness: 0.2,
    roughness: 0.6,
    envMapIntensity: 0.8,
  })
}

export const STRAP_MATERIALS: Record<string, () => THREE.MeshStandardMaterial> = {
  'obsidian-sport': () =>
    new THREE.MeshStandardMaterial({ color: new THREE.Color('#0d0e0f'), metalness: 0, roughness: 0.85 }),
  'titanium-link': () =>
    new THREE.MeshStandardMaterial({ color: new THREE.Color('#8f9397'), metalness: 1, roughness: 0.3 }),
  'classic-leather': () =>
    new THREE.MeshStandardMaterial({ color: new THREE.Color('#4a3126'), metalness: 0, roughness: 0.92 }),
  'performance-band': () =>
    new THREE.MeshStandardMaterial({ color: new THREE.Color('#1a1b1e'), metalness: 0.1, roughness: 0.62 }),
}

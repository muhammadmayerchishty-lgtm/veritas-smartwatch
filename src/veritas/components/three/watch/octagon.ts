import * as THREE from 'three'

/** Extruded octagonal bezel ring with a circular cutout. Lays flat in the dial (XY) plane. */
export function octagonRingGeometry(outer: number, inner: number, depth: number, curveSegments = 48) {
  const shape = new THREE.Shape()
  const pts: [number, number][] = []
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 8
    pts.push([Math.cos(a) * outer, Math.sin(a) * outer])
  }
  shape.moveTo(pts[0][0], pts[0][1])
  for (let i = 1; i < 8; i++) shape.lineTo(pts[i][0], pts[i][1])
  shape.closePath()

  const hole = new THREE.Path()
  hole.absarc(0, 0, inner, 0, Math.PI * 2, false)
  shape.holes.push(hole)

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.018,
    bevelSegments: 2,
    curveSegments,
  })
  geo.translate(0, 0, -depth / 2)
  return geo
}

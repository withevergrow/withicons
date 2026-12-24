// forge/hand/coquette/poinsettia.mjs: a poinsettia: pointed red bracts over blush ones, fine veins, a cluster of gold beads
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// a pointed petal from (x, y) along deg, l long and w wide
const leaf = (x, y, deg, l, w) => {
  const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180), pts = []
  const P = (t, sg) => { const u = t * l, v = sg * w / 2 * Math.sin(Math.PI * Math.pow(t, 0.8)); pts.push([x + u * c - v * s, y + u * s + v * c]) }
  for (let i = 0; i <= 16; i++) P(i / 16, 1)
  for (let i = 15; i > 0; i--) P(i / 16, -1)
  return k.poly(pts, 0.25)
}
const polar = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)]

const parts = () => {
  const ring = (n, a0, r, w) => Array.from({ length: n }, (_, i) => leaf(12, 12, a0 + i * 360 / n, r, w))
  const vein = (n, a0, r0, r1) => k.union(Array.from({ length: n }, (_, i) => k.tube([polar(12, 12, r0, a0 + i * 360 / n), polar(12, 12, r1, a0 + i * 360 / n)], 0.55)))
  return [
    k.rose(k.union(ring(6, -60, 10.6, 5)), { plate: 'A', detail: vein(6, -60, 5.4, 8.6) }),
    k.satin(k.union(ring(3, -90, 9.6, 5.4)), { plate: 'K', detail: vein(3, -90, 3.6, 7) }), k.satin(k.union(ring(3, -30, 9.6, 5.4)), { plate: 'K', detail: vein(3, -30, 3.6, 7) }),
    k.gold(k.union([0, 72, 144, 216, 288].map(a => k.disc(...polar(12, 12, 1.5, a - 90), 1)), k.disc(12, 12, 1)), { plate: 'S', ow: 0.4 }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}

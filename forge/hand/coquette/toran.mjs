// forge/hand/coquette/toran.mjs: a door garland: a gold cord swag, marigold rosettes and hanging mango leaves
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
// a scalloped disc: n petals of radius q on a circle of radius R
const scallop = (cx, cy, R, q, n, a0 = -90) => k.union(k.disc(cx, cy, R), Array.from({ length: n }, (_, i) => { const a = (a0 + i * 360 / n) * Math.PI / 180; return k.disc(cx + R * Math.cos(a), cy + R * Math.sin(a), q) }))

const parts = () => {
  const at = [[4, 4.6, 8], [8, 5.5, 10], [12, 5.8, 13.4], [16, 5.5, 10], [20, 4.6, 8]]
  return [
    k.gold(k.tube('M1.8 3 C6 6.6 18 6.6 22.2 3', 1.7), { plate: 'K' }),
    k.body(k.union([at[1], at[3]].map(([x, y, l]) => leaf(x, y, 90, l, 4.4))), { detail: k.union([at[1], at[3]].map(([x, y, l]) => k.seg(x, y + 3, x, y + l - 3, 0.6))) }),
    k.rose(k.union([at[0], at[4]].map(([x, y, l]) => leaf(x, y, 90, l, 4))), { detail: k.union([at[0], at[4]].map(([x, y, l]) => k.seg(x, y + 3, x, y + l - 2.8, 0.6))) }),
    k.satin(leaf(12, 6, 90, 14.6, 5.2), { plate: 'A', detail: k.seg(12, 9.4, 12, 17, 0.6) }),
    k.gold(k.union(at.map(([x, y]) => scallop(x, y, 1.3, 0.8, 6))), { ow: 0.4, noShade: true }), k.fill(k.union(at.map(([x, y]) => k.disc(x, y, 0.7))), 'c3', { plate: 'A' }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}

// forge/hand/coquette/marigold.mjs: a full marigold: three ruffled rings of gold petals round a satin heart, two leaves behind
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
  return [
    k.rose(k.union(leaf(6, 17, 140, 6.6, 4), leaf(18, 17, 40, 6.6, 4)), { plate: 'K' }),
    k.gold(scallop(12, 11.6, 7.5, 2, 13), { plate: 'K' }),
    k.gold(scallop(12, 11.6, 5, 1.6, 11, -74)), k.gold(scallop(12, 11.6, 2.8, 1.2, 8), { noShade: true }),
    k.satin(k.disc(12, 11.6, 1.6), { plate: 'A', ow: 0.45 }),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}

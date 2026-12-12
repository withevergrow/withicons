// forge/hand/coquette/wreath.mjs — a clear blush ring round an open middle, dressed with eight rose leaves laid along
// it, three ribbon-red berries at the top and one satin bow at the bottom; replaces a dense muddy ring.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const D = Math.PI / 180
const C = [12, 11.6]
const leaf = (cx, cy, a, L, W) => {
  const c = Math.cos(a * D), s = Math.sin(a * D), P = (x, y) => [cx + x * c - y * s, cy + x * s + y * c]
  const pts = []
  for (let i = 0; i <= 10; i++) { const t = -1 + 2 * i / 10; pts.push(P(t * L, -W * (1 - t * t))) }
  for (let i = 9; i > 0; i--) { const t = -1 + 2 * i / 10; pts.push(P(t * L, W * (1 - t * t))) }
  return k.poly(pts, 0.2)
}
export default function render() {
  const leaves = []
  for (const a of [-20, 20, 60, 120, 160, 200]) {
    leaves.push(leaf(C[0] + 7 * Math.cos(a * D), C[1] + 7 * Math.sin(a * D), a + 90 + (a % 40 ? 34 : -34), 2.8, 1.2))
  }
  return paint([[
    k.body(k.ring(C[0], C[1], 7, 3.8)),
    k.rose(k.union(leaves), { plate: 'K', ow: 0.4 }),
    k.satin(k.union(k.disc(9.6, 5.2, 1.3), k.disc(12, 4.2, 1.3), k.disc(14.4, 5.2, 1.3)), { plate: 'A', ow: 0.4 }),
    k.bow(12, 19.4, 0.8, 0),
  ]].flat(Infinity).filter(Boolean))
}

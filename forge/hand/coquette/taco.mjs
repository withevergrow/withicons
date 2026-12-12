// forge/hand/coquette/taco.mjs — a taco tipped to the right: a gold folded half-moon shell with a fold crease and toasted
// specks, a ruffled blush lettuce frill spilling over its rim and a ribbon-red filling stripe, so it reads as a taco, not a bowl.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const T = -16 * Math.PI / 180, OX = 12, OY = 12
const r = ([x, y]) => [+(OX + (x - OX) * Math.cos(T) - (y - OY) * Math.sin(T)).toFixed(2), +(OY + (x - OX) * Math.sin(T) + (y - OY) * Math.cos(T)).toFixed(2)]
const arc = (cx, cy, rx, ry, a0, a1, n = 36) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return r([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]) })

export default function render() {
  const shell = k.poly(arc(12, 11.4, 9.6, 8.8, 0, 180), 0.6)
  const frill = k.union(k.poly([r([3, 9]), r([21, 9]), r([21, 12]), r([3, 12])], 0.8), ...[3.8, 6.4, 9, 11.6, 14.2, 16.8, 19.4].map((x, i) => { const [a, b] = r([x + 0.6, i % 2 ? 8.4 : 9]); return k.disc(a, b, 1.6) }))
  const stripe = k.tube([r([4, 10.6]), r([20, 10.6])], 2)
  const specks = k.union(...[[8, 14.6], [12.6, 16.4], [15.8, 13.8]].map(p => { const [a, b] = r(p); return k.disc(a, b, 0.5) }))
  return paint([
    k.body(frill, { plate: 'A', ow: 0.5 }),
    k.satin(stripe, { plate: 'A', ow: 0.45 }),
    k.gold(shell, { plate: 'K' }),
    k.ink(arc(12, 11.6, 7.2, 6.6, 20, 160), 0.8),
    k.fill(specks, 'c2'),
  ].flat(Infinity).filter(Boolean))
}

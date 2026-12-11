// forge/hand/coquette/dices.mjs — two tilted dice: a blush die in front showing five wine pips and a rose die behind
// showing two, with a small bow on the front die's corner; replaces overlapping squares and a bent pipe.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const D = Math.PI / 180
const sq = (cx, cy, h, deg) => [[-h, -h], [h, -h], [h, h], [-h, h]].map(([x, y]) =>
  [cx + x * Math.cos(deg * D) - y * Math.sin(deg * D), cy + x * Math.sin(deg * D) + y * Math.cos(deg * D)])
const at = (cx, cy, deg, x, y) => [cx + x * Math.cos(deg * D) - y * Math.sin(deg * D), cy + x * Math.sin(deg * D) + y * Math.cos(deg * D)]
const pips = (cx, cy, deg, list, r) => k.union(list.map(([x, y]) => { const [px, py] = at(cx, cy, deg, x, y); return k.disc(px, py, r) }))

export default function render() {
  const A = [9.2, 14.6, -12], B = [16.4, 7.6, 18]
  return paint([[
    k.rose(k.poly(sq(B[0], B[1], 4.5, B[2]), 1.6), { plate: 'K' }),
    k.fill(pips(...B, [[-1.7, -1.7], [1.7, 1.7]], 0.95), 'ink'),
    k.body(k.poly(sq(A[0], A[1], 5.6, A[2]), 2)),
    k.fill(pips(...A, [[0, 0], [-2.7, -2.7], [2.7, -2.7], [-2.7, 2.7], [2.7, 2.7]], 1), 'ink'),
    k.bow(3.9, 9.6, 0.5, -24),
  ]].flat(Infinity).filter(Boolean))
}

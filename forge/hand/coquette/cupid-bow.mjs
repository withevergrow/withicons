// forge/hand/coquette/cupid-bow.mjs — Cupid's bow on the diagonal: a gold recurve limb with a fine rose string, and
// one rose arrow through it with a ribbon-red heart tip pointing up right and blush fletching; replaces a merged lump.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const D = Math.PI / 180
// local frame: arrow along +x through the centre; turned -45 degrees so it points up and to the right
const T = ([x, y]) => [12 + x * Math.cos(-45 * D) - y * Math.sin(-45 * D), 12 + x * Math.sin(-45 * D) + y * Math.cos(-45 * D)]
const qb = (p0, p1, p2, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, m = 1 - t; return [m * m * p0[0] + 2 * m * t * p1[0] + t * t * p2[0], m * m * p0[1] + 2 * m * t * p1[1] + t * t * p2[1]] })
export default function render() {
  const limb = qb([-4.2, -9], [6.4, 0], [-4.2, 9]).map(T)
  const [hx, hy] = T([6.8, 0])
  return paint([[
    k.fill(k.tube([T([-4.2, -9]), T([-4.2, 9])], 0.6), 'c2'),
    k.gold(k.tube(limb, 2), { plate: 'K', ow: 0.4 }),
    k.body(k.union(k.poly([T([-9.4, 0]), T([-7.6, -2.2]), T([-5.2, -2.2]), T([-5.2, 2.2]), T([-7.6, 2.2])], 0.5)), { plate: 'A', ow: 0.45 }),
    k.rose(k.tube([T([-8.6, 0]), T([5, 0])], 1.5), { plate: 'A', ow: 0.4 }),
    k.heart(hx, hy, 6.2, -135, { plate: 'A' }),
  ]].flat(Infinity).filter(Boolean))
}

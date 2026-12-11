// forge/hand/plush/shrimp.mjs: a felt shrimp curled into a C: a tapered tomato body in sewn segments, the head up on the right with a knot eye and two long antennae, little legs inside the curl and a fanned tail on the left.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

const CX = 11.5, CY = 12.5, RAD = 6
const at = a => [CX + RAD * Math.cos(a * Math.PI / 180), CY + RAD * Math.sin(a * Math.PI / 180)]

export default function render(icon) {
  const P = ctxOf(icon)
  const body = P.unite(...Array.from({ length: 23 }, (_, i) => { const a = -35 + i * 9, [x, y] = at(a); return P.circle(x, y, 3.5 - i * 0.085) }))
  const rings = [12, 42, 72, 102, 132].map(a => { const w = 3.5 - (a + 35) / 9 * 0.085 - 0.75, r0 = RAD - w, r1 = RAD + w, c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return [[CX + r0 * c, CY + r0 * s], [CX + r1 * c, CY + r1 * s]] })
  const [tx, ty] = at(166)
  const fan = P.unite(P.poly([[tx + 0.5, ty + 0.5], [1.25, ty - 3.75], [4, ty - 5]], 0.7), P.poly([[tx + 0.5, ty + 0.5], [4.5, ty - 5.25], [7.5, ty - 4.5]], 0.7))
  const legs = [30, 60, 90].map(a => { const r0 = RAD - 2.2, r1 = RAD - 4, c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return [[CX + r0 * c, CY + r0 * s], [CX + r1 * c - 0.6, CY + r1 * s - 0.6]] })
  const pieces = [
    P.thread([[[17.5, 6.5], [15.5, 2.75], [10.5, 1.75], [7, 3]], [[19.25, 7.75], [20.25, 3.5], [22.5, 2]]], { w: 0.6, role: 'ink', part: 'K' }),
    P.felt('c1', P.round(fan, 0.4), { part: 'K', stitch: false, out: 0.5 }),
    P.thread(legs, { w: 0.8, role: 'ink', op: 0.8, part: 'K' }),
    P.felt('c1', P.clip(body, P.cut(P.rect(0, 0, 24, 24), P.circle(17.5, 7.75, 3.3))), { part: 'K', stitch: false }),
    P.thread(rings, { w: 0.55, role: 'edge', op: 0.9, part: 'K' }),
    P.felt('c1', P.drop(17.5, 8.25, 3.2, 21.75, 9.5, 0.5), { part: 'K', stitch: false }),
    P.knot(17.75, 7.25, 0.8, 'ink', { part: 'K' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

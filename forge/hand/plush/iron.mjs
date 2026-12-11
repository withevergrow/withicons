// forge/hand/plush/iron.mjs: a clothes iron facing left, a tomato body over a pointed cream soleplate, a sky handle arc
// on top, a sunflower temperature dial on the side and two cream steam puffs rising off the nose (A).
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const sole = P.path('M2.25 19.5 C3.5 16.75 6.5 15 10.5 15 H21.5 V20.25 H3 Z')
  const body = P.path('M3.25 17.25 C4.25 13 7.5 10.25 11.5 10.25 H19 A2.5 2.5 0 0 1 21.5 12.75 V17.25 Z')
  const pieces = [
    P.tube('c3', [[10.75, 10.75], [11.5, 6.25], [19.25, 6.25], [19.75, 10.75]], 2.5, { part: 'K' }),
    P.felt('tint', P.fillet(P.round(sole, 0.6), 0.5), { part: 'K', ...SOFT }),
    P.felt('c1', P.round(body, 1.1), { part: 'K' }),
    ...P.button(16.75, 14, 1.9, 'c2', { part: 'K' }),
    P.knot(6.5, 19, 0.5, 'ink', { part: 'K', op: 0.5 }), P.knot(9.5, 19, 0.5, 'ink', { part: 'K', op: 0.5 }), P.knot(12.5, 19, 0.5, 'ink', { part: 'K', op: 0.5 }),
    P.felt('tint', P.circle(4.25, 9.75, 1.5), { part: 'A', stitch: false, out: 0.45 }),
    P.felt('tint', P.circle(6.25, 6, 1.25), { part: 'A', stitch: false, out: 0.45 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

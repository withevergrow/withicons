// forge/hand/plush/door-lock.mjs: a tomato felt door with two sunk panels and a gold knob, and a clean padlock badge (sky shackle, sunflower body, keyhole) sewn on the lower-right corner.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const body = P.rr(12.75, 15, 21.75, 22, 1.75)
  const shackle = P.arcPts(17.25, 15, 2.6, 180, 360)
  const hole = P.unite(P.circle(17.25, 17.9, 0.9), P.rr(16.85, 18, 17.65, 20.1, 0.35))
  const pieces = [
    P.felt('c1', P.rr(3.5, 2, 16.75, 21.75, [2.25, 2.25, 0.75, 0.75]), { part: 'K' }),
    P.flat('shadow', P.rr(6, 4.75, 14.25, 10.25, 1), { part: 'K', op: 0.16 }),
    P.flat('shadow', P.rr(6, 12.75, 11, 19.5, 1), { part: 'K', op: 0.16 }),
    P.felt('c2', P.circle(13.5, 9.25, 1.1), { part: 'K', stitch: false, out: 0.45 }),
    P.moat(P.unite(body, P.bar(shackle, 1.7)), 1),
    P.tube('c3', [[14.65, 16], ...shackle, [19.85, 16]], 1.6, { part: 'A', stitch: false, out: 0.5 }),
    P.felt('c2', body, { part: 'S', stitch: false }),
    P.flat('ink', hole, { part: 'S' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

// forge/hand/plush/kalash.mjs — a round sunflower brass pot with a neck and a tomato rim, five mint mango leaves
// fanning out of its mouth and a tomato coconut sitting on top, a tomato band embroidered round the belly.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const pot = P.fillet(P.unite(P.circle(12, 15.25, 6), P.rr(9.25, 9, 14.75, 12, 0.5)), 1)
  const leaves = P.unite(
    P.lens(11, 9.5, 3, 7.5, 1.6), P.lens(11.25, 9, 5.25, 3.75, 1.6),
    P.lens(13, 9.5, 21, 7.5, 1.6), P.lens(12.75, 9, 18.75, 3.75, 1.6),
  )
  const pieces = [
    P.felt('c2', pot, { part: 'K' }),
    P.felt('c4', leaves, { part: 'A', stitch: false }),
    P.felt('c1', P.ellipse(12, 6, 2.9, 3.25), { part: 'A', stitch: false }),
    P.felt('c1', P.pill(7.5, 8.5, 16.5, 11), { part: 'K', stitch: false, out: 0.55 }),
    P.thread(P.arcPts(12, 8, 8.6, 55, 125, 5), { w: 1.1, role: 'c1', part: 'K' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

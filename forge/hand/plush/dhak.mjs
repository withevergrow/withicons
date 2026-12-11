// forge/hand/plush/dhak.mjs — a long tomato barrel drum lying on its side with a cream skin head at each end, its rope
// lacing a clean light zigzag, and two sunflower drumsticks leaning against it, knobs up.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const body = P.fillet(P.unite(P.rr(4.5, 9.25, 19.5, 20.75, 2), P.ellipse(12, 15, 8, 6.25)), 1)
  const zig = [[6.75, 10.75], [8.75, 19.25], [10.75, 10.75], [12.75, 19.25], [14.75, 10.75], [16.75, 19.25]]
  const pieces = [
    P.tube('c2', [[10.5, 10], [17.5, 3]], 1.7, { part: 'A', stitch: false, out: 0.5 }),
    P.tube('c2', [[14, 10], [21, 3]], 1.7, { part: 'A', stitch: false, out: 0.5 }),
    P.felt('c2', P.unite(P.circle(17.75, 2.75, 1.35), P.circle(21.25, 2.75, 1.35)), { part: 'A', stitch: false, out: 0.5 }),
    P.felt('c1', body, { part: 'K', stitch: false }),
    P.thread([zig], { w: 1, role: 'edge', op: 0.95, part: 'K' }),
    P.felt('tint', P.ellipse(3.75, 15, 1.9, 5.25), { part: 'K', stitch: false, out: 0.5 }),
    P.felt('tint', P.ellipse(20.25, 15, 1.9, 5.25), { part: 'K', stitch: false, out: 0.5 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

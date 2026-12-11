// forge/hand/plush/cctv.mjs: a security camera: a sky camera body angled down to the left with a sunflower lens and
// a sky iris at its front, a tomato record light, held by a short mint arm screwed into a mint wall plate.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const r = f => P.rot(f, -15, 11, 10.5)
  const pieces = [
    P.felt('c4', P.rr(19.25, 5.5, 22.25, 18, 1.3), { part: 'K', stitch: false }),
    P.tube('c4', [[14.5, 12.5], [17, 15.75], [19.75, 15.75]], 2.2, { part: 'K', ...SOFT }),
    P.felt('c3', r(P.rr(4.5, 6.75, 17.5, 14.25, [2, 3.5, 3.5, 2])), { part: 'A' }),
    P.felt('c2', P.circle(5, 12.25, 3.1), { part: 'A', stitch: false }),
    P.felt('c3', P.circle(5, 12.25, 1.4), { part: 'A', stitch: false, out: 0.45, shade: false }),
    P.knot(4.5, 11.75, 0.45, 'shine', { part: 'A', op: 0.9 }),
    P.knot(14.25, 8.4, 0.7, 'c1', { part: 'A' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

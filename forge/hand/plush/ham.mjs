// forge/hand/plush/ham.mjs: a roast ham leg: a tomato crusted body tapering up-right to a cream bone with a knob (A), and
// a big cut face on the wide end: cream fat ring round bubblegum meat with a small bone mark.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const body = P.fillet(P.unite(P.drop(9.5, 14.5, 7, 16.5, 7.5, 2), P.circle(9.5, 14.5, 7)), 0.8)
  const face = (rx, ry) => P.rot(P.ellipse(7.75, 16.25, rx, ry), 45, 7.75, 16.25)
  return compose(restoreParts([
    P.tube('tint', [[14.5, 9.5], [18.25, 5.75]], 2.1, { part: 'A', stitch: false, out: 0.5 }),
    P.felt('tint', P.unite(P.circle(17.75, 4.25, 1.45), P.circle(19.75, 6.25, 1.45)), { part: 'A', stitch: false, out: 0.5 }),
    P.felt('c1', body, { part: 'K' }),
    P.felt('tint', face(5.25, 3.9), { part: 'K', stitch: false, out: 0.5 }),
    P.felt('accent', face(4.1, 2.8), { part: 'K', stitch: false, out: 0.35, hi: false }),
    P.knot(8.4, 15.6, 0.8, 'tint', { part: 'K' }),
  ], icon), icon)
}

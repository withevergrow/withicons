// forge/hand/plush/caravan.mjs — a stuffed round-nosed caravan: a tomato body with a cream belt stripe, a big cream
// window, a sunflower door, a dark wheel with a cream hub tucked in its arch, and a sky tow bar with a ball hitch.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const body = P.rr(2, 4.5, 19.5, 17.75, [3.5, 6, 1.75, 1.75])
  const wheel = P.circle(8.75, 17.75, 2.75)
  const pieces = [
    P.tube('c3', [[18.5, 15.75], [21.25, 15.75]], 1.3, { part: 'K', stitch: false, out: 0.5 }),
    P.felt('c3', P.circle(21.75, 15.75, 1.05), { part: 'K', stitch: false, out: 0.5 }),
    P.felt('c1', body, { part: 'K' }),
    P.felt('tint', P.rr(4.5, 7.5, 11, 11.75, 1.25), { part: 'A', stitch: false, out: 0.5 }),
    P.felt('c2', P.rr(13.25, 8.5, 17, 16.25, [1.5, 1.5, 0.5, 0.5]), { part: 'A', stitch: false, out: 0.5 }),
    P.knot(14.25, 12.5, 0.45, 'ink', { part: 'A' }),
    P.moat(wheel, 0.9),
    P.felt('ink', wheel, { part: 'A', stitch: false, lineRole: 'ink' }),
    P.felt('tint', P.circle(8.75, 17.75, 1.05), { part: 'A', stitch: false, line: false, shade: false, hi: false }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

// forge/hand/plush/megaphone-off.mjs: the plush megaphone (sunflower cone, sky mouth rim, back cap and grip) slimmed a
// little and crossed by one moated tomato slash (S), so the cone stays readable under the cross.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const pieces = [
    P.felt('c3', P.rr(6.25, 12.5, 9.75, 20, 1.6), { part: 'K', stitch: false }),
    P.felt('c3', P.rr(3, 8.75, 9, 15.25, 2.1), { part: 'K', stitch: false }),
    P.felt('c2', P.poly([[8, 9], [17.25, 4.25], [17.25, 19.75], [8, 15]], [0.8, 1.2, 1.2, 0.8]), { part: 'K' }),
    P.felt('c3', P.rr(16.25, 3, 20.5, 21, 2.1), { part: 'K', stitch: false }),
    ...P.slash({ from: [3.25, 3.25], to: [20.75, 20.75], w: 2.5, gap: 1.1 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

// forge/hand/plush/mithai-box.mjs: an open box of Indian sweets: a tomato lid tipped open behind, a cream liner, and
// sweets sitting in the box (two sunflower laddoos and a bubblegum kaju-katli diamond, the A part) above the tomato front
// wall with a sunflower ribbon stripe.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const sweet = { part: 'A', stitch: false, out: 0.5 }
  return compose(restoreParts([
    P.felt('c1', P.rot(P.rr(3.75, 3, 20.25, 7.25, 1.75), -7, 12, 7), { part: 'K', stitch: false }),
    P.felt('tint', P.rr(3.75, 7.75, 20.25, 15, 1.5), { part: 'K', stitch: false, shade: false }),
    P.felt('c2', P.circle(7.25, 11.5, 2.3), sweet),
    P.felt('accent', P.poly([[12, 7.75], [14.6, 10.75], [12, 13.75], [9.4, 10.75]], 0.8), sweet),
    P.felt('c2', P.circle(16.75, 11.5, 2.3), sweet),
    P.felt('c1', P.rr(3, 13.5, 21, 21.5, [1, 1, 2.5, 2.5]), { part: 'K' }),
    P.felt('c2', P.rr(3, 16.25, 21, 18.25, 0), { part: 'K', stitch: false, shade: false, out: 0.4 }),
  ], icon), icon)
}

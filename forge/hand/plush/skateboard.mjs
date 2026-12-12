// forge/hand/plush/skateboard.mjs: a side-view skateboard, a fat tomato deck with both kicktails curling up, two sky trucks
// under it and four small sunflower wheels (two per truck, the far one peeking out behind) that spin (A).
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const deck = P.linesOf('M2.75 7.75 C3 10.25 4.5 11.75 7 11.75 H17 C19.5 11.75 21 10.25 21.25 7.75')[0]
  const wheel = (x, far) => P.felt('c2', P.circle(x, 17.25, far ? 1.85 : 2.15), { part: 'A', stitch: false, out: 0.5, shade: !far })
  const pieces = [
    wheel(8.75, true), wheel(18, true),
    P.felt('c3', P.poly([[5, 12.5], [9, 12.5], [8.25, 15.5], [5.75, 15.5]], 0.6), { part: 'K', ...SOFT }),
    P.felt('c3', P.poly([[15, 12.5], [19, 12.5], [18.25, 15.5], [15.75, 15.5]], 0.6), { part: 'K', ...SOFT }),
    wheel(6, false), wheel(15.25, false),
    P.knot(6, 17.25, 0.55, 'ink', { part: 'A', op: 0.6 }), P.knot(15.25, 17.25, 0.55, 'ink', { part: 'A', op: 0.6 }),
    P.tube('c1', deck, 3, { part: 'K' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

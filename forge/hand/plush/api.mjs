// forge/hand/plush/api.mjs: a code-bracket plug: two fat sky angle brackets holding a tomato plug with sunflower prongs
// and a short cord, the "connect through code" metaphor drawn big enough for 16px.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const pieces = [
    P.chevron(2.75, 12, 180, 6.5, { role: 'c3', w: 3, part: 'K', stitch: false }),
    P.chevron(21.25, 12, 0, 6.5, { role: 'c3', w: 3, part: 'K', stitch: false }),
    P.tube('c2', [[10.5, 5], [10.5, 8.5]], 1.6, { part: 'A', ...SOFT }),
    P.tube('c2', [[13.5, 5], [13.5, 8.5]], 1.6, { part: 'A', ...SOFT }),
    P.tube('c1', [[12, 15], [12, 19.5]], 2, { part: 'A', ...SOFT }),
    P.felt('c1', P.rr(8.75, 8, 15.25, 15.25, [1.2, 1.2, 3, 3]), { part: 'A', stitch: false }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

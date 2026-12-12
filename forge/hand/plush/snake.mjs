// forge/hand/plush/snake.mjs: a stuffed felt snake coiled into an S: one even mint tube with a sunflower belly stripe, a diamond head with a knot eye and a forked red tongue.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

const BODY = 'M3.25 20.5 H14.25 C17.75 20.5 17.75 15 14.25 15 H9.25 C5.75 15 5.75 9.5 9.25 9.5 H13'

export default function render(icon) {
  const P = ctxOf(icon)
  const pts = P.linesOf(BODY)[0]
  const pieces = [
    P.thread([[[19.5, 8.25], [21.25, 8.25]], [[22.4, 7.2], [21.25, 8.25], [22.4, 9.3]]], { w: 0.7, role: 'c1', part: 'K' }),
    P.tube('c4', pts, 3, { part: 'K', stitch: false }),
    P.thread([pts.slice(1, -1)], { w: 0.7, role: 'c2', op: 0.95, part: 'K' }),
    P.felt('c4', P.poly([[11.5, 9.5], [15.25, 5], [20.25, 8.25], [15.25, 12.25]], 1.3), { part: 'K', stitch: false }),
    P.knot(15.6, 7.6, 0.75, 'ink', { part: 'K' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

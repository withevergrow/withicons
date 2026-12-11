// forge/hand/plush/playground.mjs: a playground slide: a mint tower roof over a sky platform, a sunflower ladder with
// rungs below it, and a long tomato slide sweeping from the platform down to the ground.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const soft = { part: 'K', stitch: false, out: 0.5 }
  return compose(restoreParts([
    P.tube('c2', [[4, 8.5], [4, 21]], 2, soft),
    P.tube('c2', [[9, 8.5], [9, 21]], 2, soft),
    P.tube('c2', [[4, 12.5], [9, 12.5]], 1.6, soft),
    P.tube('c2', [[4, 16.5], [9, 16.5]], 1.6, soft),
    P.tube('c1', P.linesOf('M8.5 9 C12.25 9 13.25 12 14.5 15 C15.75 18 17 19.75 21 19.75')[0], 3, { part: 'K' }),
    P.felt('c3', P.rr(2.5, 6.75, 11, 9.75, 1.2), { part: 'K', stitch: false }),
    P.felt('c4', P.poly([[6.75, 1.5], [11.5, 5.75], [2, 5.75]], [1.2, 0.9, 0.9]), { part: 'K', stitch: false }),
  ], icon), icon)
}

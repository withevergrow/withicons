// forge/hand/plush/person-walking.mjs: a chunky walker in mid-stride: a solid sunflower head, a tomato body with both
// arms swinging (A), sky legs in a wide stride.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const t = { stitch: false, out: 0.5, pinch: false }
  return compose(restoreParts([
    P.tube('c1', [[12.5, 9], [10, 10.75], [8.5, 13.75]], 2.5, { part: 'A', ...t }),
    P.tube('c1', [[13, 9.25], [15, 12], [17.25, 12.75]], 2.5, { part: 'A', ...t }),
    P.tube('c3', [[11.75, 13.75], [9.5, 17.25], [7, 20.75]], 2.8, { part: 'K', ...t }),
    P.tube('c3', [[11.75, 13.75], [13.75, 17], [14.75, 20.75]], 2.8, { part: 'K', ...t }),
    P.tube('c1', [[12.75, 9], [11.75, 13.75]], 3.3, { part: 'K', ...t }),
    P.felt('c2', P.circle(14, 4.5, 2.75), { part: 'K', stitch: false }),
  ], icon), icon)
}

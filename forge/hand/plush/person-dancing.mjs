// forge/hand/plush/person-dancing.mjs: a chunky dancer: a solid sunflower head, a tomato body with one arm raised high
// and one flung out (A), and sky legs, one planted and one kicked out to the side.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const t = { stitch: false, out: 0.5, pinch: false }
  return compose(restoreParts([
    P.tube('c3', [[12, 14], [10, 17.5], [10.75, 21]], 2.8, { part: 'K', ...t }),
    P.tube('c3', [[12, 14], [16, 15.25], [18.5, 18.75]], 2.8, { part: 'K', ...t }),
    P.tube('c1', [[12.75, 8.75], [10, 7.25], [8.5, 3]], 2.5, { part: 'A', ...t }),
    P.tube('c1', [[13.25, 9.25], [16.25, 11.25], [19, 10.5]], 2.5, { part: 'A', ...t }),
    P.tube('c1', [[13, 9], [12, 14]], 3.6, { part: 'K', ...t }),
    P.felt('c2', P.circle(15, 4.5, 2.75), { part: 'K', stitch: false }),
  ], icon), icon)
}

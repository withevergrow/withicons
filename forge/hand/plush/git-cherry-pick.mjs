// forge/hand/plush/git-cherry-pick.mjs: a cherry pick on a commit graph: a tomato cherry with a mint stem picked from
// the top (A), a sky arrow carrying it down (S) onto a sky main lane with a sunflower commit and the landed cherry commit.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  return compose(restoreParts([
    P.felt('c3', P.seg(2.5, 18, 21.5, 18, 2.4), { part: 'K', stitch: false, pinch: false }),
    ...P.button(6.5, 18, 2.5, 'c2', { part: 'K' }),
    P.felt('c1', P.circle(16.5, 18, 3), { part: 'K', stitch: false }),
    P.tube('c4', [[6.25, 4.25], [7, 2.5], [8.75, 1.75]], 1.4, { part: 'A', stitch: false, out: 0.45 }),
    P.felt('c1', P.circle(6, 7, 3), { part: 'A', stitch: false }),
    P.felt('c3', P.stroke('M10.25 7 H13.5 A3 3 0 0 1 16.5 10 V11', 2.3), { part: 'S', stitch: false, pinch: false }),
    P.felt('c3', P.poly([[13.25, 10.5], [19.75, 10.5], [16.5, 14]], [0.7, 0.7, 0.8]), { part: 'S', stitch: false }),
  ], icon), icon)
}

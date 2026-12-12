// forge/hand/plush/chart-histogram.mjs: four separate mint bars of clearly different heights, side by side with seams
// between them, standing on a sky L axis (A).
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const bars = [[6.25, 13.5], [10.25, 8.5], [14.25, 4.75], [18.25, 11]]
  return compose(restoreParts([
    ...bars.map(([x, y], i) => P.felt('c4', P.rr(x, y, x + 3.6, 19.5, [1.2, 1.2, 0, 0]), { part: 'K', stitch: false })),
    P.felt('c3', P.stroke('M3.5 3.5 V18 A2.25 2.25 0 0 0 5.75 20.25 H22', 2), { part: 'A', stitch: false, pinch: false }),
  ], icon), icon)
}

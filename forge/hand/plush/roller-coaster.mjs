// forge/hand/plush/roller-coaster.mjs: a tomato coaster track rolling over a big hill and a dip on sunflower support
// posts, with a sky cart on cream wheels sitting on the hilltop (S), on a mint ground strip.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const posts = [[4.5, 12.4], [11.5, 9.6], [16, 15.6], [20.5, 11.4]]
  return compose(restoreParts([
    P.felt('c4', P.pill(1.75, 19.5, 22.25, 22), { part: 'K', stitch: false, pinch: false }),
    ...posts.map(([x, y]) => P.felt('c2', P.seg(x, y, x, 20, 1.5), { part: 'A', stitch: false, out: 0.45, pinch: false })),
    P.felt('c1', P.stroke('M1.75 14.5 C4.5 14.5 5 8 8.5 8 C12 8 12.5 16.5 16 16.5 C19 16.5 19.5 11.5 22.25 11.5', 2.3), { part: 'K', stitch: false, pinch: false }),
    P.felt('c3', P.path('M5 2.25 H7.5 V3.75 H11.75 C12 3.75 12.25 4 12 4.75 L11.5 5.75 H5.5 L4.75 3 C4.6 2.5 4.75 2.25 5 2.25 Z'), { part: 'S', stitch: false }),
    P.knot(6.9, 6.1, 1, 'ink', { part: 'S' }),
    P.knot(10.1, 6.1, 1, 'ink', { part: 'S' }),
  ], icon), icon)
}

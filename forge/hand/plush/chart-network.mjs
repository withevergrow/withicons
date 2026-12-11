// forge/hand/plush/chart-network.mjs: the sky chart axes holding a little stitched network: four round felt nodes
// (tomato, sunflower, mint, bubblegum) joined by thin sunflower link tubes, every node clear of its neighbours.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const N = [[8.25, 16], [11.75, 9.25], [18, 13.25], [18.25, 5.25]]
  const link = (a, b) => P.tube('c2', [N[a], N[b]], 1.5, { part: 'A', stitch: false, out: 0.45 })
  const pieces = [
    P.tube('c3', [[3, 3.25], [3, 21], [21, 21]], 2.6, { part: 'K', stitch: false }),
    link(0, 1), link(1, 2), link(1, 3), link(0, 2),
    P.felt('c1', P.circle(...N[0], 2.3), { part: 'A', ...SOFT }),
    P.felt('c4', P.circle(...N[1], 2.5), { part: 'A', ...SOFT }),
    P.felt('accent', P.circle(...N[2], 2.3), { part: 'A', ...SOFT }),
    P.felt('c3', P.circle(...N[3], 2), { part: 'A', ...SOFT }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

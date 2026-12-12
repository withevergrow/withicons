// forge/hand/plush/crutch.mjs: a forearm crutch, a long sky shaft that tapers to a tomato rubber tip, a tomato forearm
// cuff curling round the top and a fat sunflower handgrip bar sticking forward from the middle.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const lower = P.poly([[10.1, 11], [13.9, 11], [13.2, 19], [10.8, 19]], 0.5)
  const pieces = [
    P.tube('c3', [[11.9, 12], [10.75, 7.5]], 2.9, { part: 'K', stitch: false }),
    P.felt('c3', lower, { part: 'K', seam: [[[12, 12.5], [12, 18]]] }),
    P.felt('c1', P.rr(10, 18.25, 14, 21.75, [0.7, 0.7, 1.4, 1.4]), { part: 'K', ...SOFT }),
    P.thread([[[11, 20], [13, 20]]], { w: 0.5, role: 'ink', op: 0.45, part: 'K' }),
    P.arcTube('c1', 10.75, 4.75, 2.75, 45, 315, 2.3, { part: 'K', stitch: false }),
    P.tube('c2', [[12, 11.25], [18.25, 11.25]], 3, { part: 'K' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

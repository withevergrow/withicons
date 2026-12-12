// forge/hand/plush/blinds.mjs: window blinds, a tomato headrail across the top, four evenly spaced sunflower slats on two
// ladder strings and a heavier bottom rail, with a sky cord down the right ending in a sky pull knob (A).
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const ys = [7.5, 10.75, 14, 17.25]
  const pieces = [
    P.thread([[[6.5, 5.5], [6.5, 19.5]], [[14, 5.5], [14, 19.5]]], { w: 0.5, role: 'ink', op: 0.5, part: 'K' }),
    ...ys.map(y => P.felt('c2', P.pill(3.25, y - 1, 17.25, y + 1), { part: 'K', stitch: false, out: 0.5 })),
    P.felt('c1', P.rr(2.75, 19, 17.75, 21.5, 1.1), { part: 'K', ...SOFT }),
    P.felt('c1', P.rr(2, 2.25, 22, 5.5, 1.4), { part: 'K', seam: [[[3.5, 3.9], [20.5, 3.9]]] }),
    P.thread([[[20, 5.5], [20, 15.5]]], { w: 0.9, role: 'c3', op: 1, part: 'A' }),
    P.felt('c3', P.drop(20, 17.75, 1.6, 20, 14.75, 0.5), { part: 'A', stitch: false, out: 0.45 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

// forge/hand/plush/hand-grab.mjs: a closed felt fist seen from the front: four curled finger lumps side by side with knuckle creases, the thumb wrapped across them and a sky cuff at the wrist.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

const FINGERS = [[4.5, 7.25], [8.25, 5.5], [12, 5.75], [15.75, 7.25]] // [left x, top y], each 3.75 wide

export default function render(icon) {
  const P = ctxOf(icon)
  const palm = P.rr(5, 9, 19.5, 18.75, [2, 2, 3.5, 3.5])
  const pieces = [
    P.felt('c3', P.rr(6.75, 17.5, 17.75, 22, 1.5), { part: 'K', stitch: false }),
    P.felt('c2', palm, { part: 'K', stitch: false }),
    ...FINGERS.map(([x, y]) => P.felt('c2', P.rr(x, y, x + 3.75, 13.5, [1.85, 1.85, 1.2, 1.2]), { part: 'K', stitch: false, out: 0.55 })),
    P.felt('c2', P.fillet(P.unite(P.pill(4, 12, 14.5, 15.5), P.circle(5.5, 13.25, 2)), 0.5), { part: 'K', stitch: false, out: 0.55 }),
    P.thread([[[13.5, 13.75], [11.5, 14.5]]], { w: 0.6, role: 'ink', op: 0.45, part: 'K' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

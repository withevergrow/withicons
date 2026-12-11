// forge/hand/plush/mehndi-hand.mjs — an open cream palm with five separate fingers and a thumb, painted with tomato henna:
// a flower on the palm and dipped fingertips, the classic mehndi look.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

const FINGERS = [[6.25, 5.25], [9.25, 3], [12.25, 3.5], [15.25, 6]] // [left x, top y], each 2.4 wide

export default function render(icon) {
  const P = ctxOf(icon)
  const fingers = FINGERS.map(([x, y]) => P.pill(x, y, x + 2.4, 13))
  const thumb = P.seg(8.25, 16.5, 3.75, 11.25, 2.6)
  const hand = P.unite(P.rr(6.25, 10.75, 17.65, 21.5, [1, 1, 3.25, 3.25]), ...fingers, thumb)
  const tips = P.unite(FINGERS.map(([x, y]) => P.clip(P.pill(x, y, x + 2.4, 13), P.rect(0, 0, 24, y + 1.6))), P.clip(P.seg(8.25, 16.5, 3.75, 11.25, 2.6), P.circle(3.75, 11.25, 1.7)))
  const flower = P.unite(P.around(P.circle(12, 13.6, 0.85), 6, 12, 15.75), P.circle(12, 15.75, 1))
  const pieces = [
    P.felt('tint', hand, { part: 'K', stitch: false }),
    P.flat('c1', tips, { part: 'A' }),
    P.flat('c1', flower, { part: 'A' }),
    P.thread([[[9.5, 19.5], [12, 18.75], [14.5, 19.5]]], { w: 0.8, role: 'c1', part: 'A' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

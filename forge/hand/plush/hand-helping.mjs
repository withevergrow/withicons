// forge/hand/plush/hand-helping.mjs: an open felt hand offered palm up from the left: fingers together reaching right with the tips lifting, a short thumb raised on top, a sky cuff at the wrist and a little heart resting above the palm.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

const HAND = 'M5 11.75 C9 12 13 13 16.75 12.75 C18.75 12.6 20 11.25 21 11.4 C22.4 11.6 22.6 13.25 21.75 14.75 C20.5 17 18.6 18.75 16 19.5 L5 20.5 Z'

export default function render(icon) {
  const P = ctxOf(icon)
  const pieces = [
    P.felt('c2', P.round(P.fillet(P.unite(P.path(HAND), P.seg(8.75, 14, 12, 9.5, 3.6)), 1.2), 0.8), { part: 'K', stitch: false }),
    P.thread([[[10, 13.6], [11.25, 12.6]]], { w: 0.6, role: 'ink', op: 0.45, part: 'K' }),
    P.thread([[[12.5, 15.6], [16.5, 15.3], [20, 14.4]], [[12, 17.9], [16, 17.6]]], { w: 0.6, role: 'ink', op: 0.45, part: 'K' }),
    P.felt('c3', P.rr(1.75, 11, 6, 21, 1.5), { part: 'K', stitch: false }),
    P.heartPatch('accent', 16.25, 6.5, 0.36, { part: 'deco' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

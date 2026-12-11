// forge/hand/plush/git-pull-request-draft.mjs: a draft pull request sewn like git-pull-request: a sky node-line-node column
// on the left, a dashed sky arrow (stitched-on dash pieces) bending down on the right, and a hollow mint ring for the draft head.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

const node = (P, x, y, role, r = 2.9, part = 'K') => P.button(x, y, r, role, { part }).filter(p => !(p.kind === 'flat' && p.role === 'shadow'))

export default function render(icon) {
  const P = ctxOf(icon)
  const dash = { part: 'A', stitch: false, pinch: false, out: 0.55 }
  return compose(restoreParts([
    P.felt('c3', P.seg(5, 6, 5, 18, 2.5), { part: 'K', stitch: false, pinch: false }),
    P.felt('c3', P.bar([[14.6, 3.4], [11.75, 6], [14.6, 8.6]], 2.5), dash),
    P.felt('c3', P.stroke('M16.4 6 H17 A2 2 0 0 1 19 8 V8.6', 2.5), dash),
    P.felt('c3', P.seg(19, 11.4, 19, 12.9, 2.5), dash),
    ...node(P, 5, 6, 'c1'),
    ...node(P, 5, 18, 'c2'),
    P.felt('c4', P.ring(19, 18, 3, 1.35), { part: 'A', stitch: false }),
  ], icon), icon)
}

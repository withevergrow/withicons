// forge/hand/plush/git-graph.mjs: a commit graph on two clean lanes: a sky main lane with three tomato/sunflower commit
// buttons spaced well apart, and a sky branch lane curving up on the right with two mint commits (the A part).
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

const node = (P, x, y, role, r = 2.5, part = 'K') => P.button(x, y, r, role, { part }).filter(p => !(p.kind === 'flat' && p.role === 'shadow'))

export default function render(icon) {
  const P = ctxOf(icon)
  return compose(restoreParts([
    P.felt('c3', P.seg(6, 4.5, 6, 19.5, 2.3), { part: 'K', stitch: false, pinch: false }),
    P.felt('c3', P.stroke('M6 19.5 H14 A4 4 0 0 0 18 15.5 V4.5', 2.3), { part: 'A', stitch: false, pinch: false }),
    ...node(P, 6, 4.5, 'c1'),
    ...node(P, 6, 12, 'c2'),
    ...node(P, 6, 19.5, 'c1'),
    ...node(P, 18, 5, 'c4', 2.5, 'A'),
    ...node(P, 18, 12.25, 'c4', 2.5, 'A'),
  ], icon), icon)
}

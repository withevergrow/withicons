// forge/hand/plush/fence.mjs: a stuffed picket fence: four fat pointed sunflower pickets, evenly spaced with clear
// gaps, sewn over two soft tomato rails that peek through between them; open, airy and readable at 24px.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

const XS = [2.25, 7.75, 13.25, 18.75]
const W = 3

export default function render(icon) {
  const P = ctxOf(icon)
  const picket = x => P.poly([[x, 6], [x + W / 2, 2.25], [x + W, 6], [x + W, 21.25], [x, 21.25]], [0.8, 0.6, 0.8, 0.8, 0.8])
  return compose(restoreParts([
    P.felt('c3', P.pill(1.25, 8.25, 22.75, 11.75), { part: 'A', stitch: false }),
    P.felt('c3', P.pill(1.25, 14.5, 22.75, 18), { part: 'A', stitch: false }),
    ...XS.map(x => P.felt('c2', picket(x), { part: 'K', stitch: false })),
  ], icon), icon)
}

// forge/hand/plush/hockey.mjs: an ice hockey stick leaning from top-left, a sunflower shaft with a tomato grip knob into a
// wide angled sky blade along the ice, and a flat tomato puck (a short cylinder with a piped top face) on the left (A).
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const blade = P.poly([[12.25, 15.5], [20, 17], [21.75, 18.5], [21, 21], [13.75, 21], [11.5, 18.75]], [0.6, 1.5, 1.2, 1, 1.4, 0.8])
  const puckBody = P.unite(P.ellipse(6, 17.75, 3.75, 1.6), P.rect(2.25, 17.75, 9.75, 19.5), P.ellipse(6, 19.5, 3.75, 1.6))
  const pieces = [
    P.tube('c2', [[4.75, 3.25], [13.5, 17.5]], 2.75, { part: 'K' }),
    P.felt('c3', blade, { part: 'K', seam: [[[13.5, 18.75], [20, 18.75]]] }),
    P.felt('c1', P.rot(P.pill(3, 1.75, 6.25, 6.25), -31.5, 4.6, 4), { part: 'K', ...SOFT }),
    P.felt('c1', puckBody, { part: 'A', ...SOFT }),
    P.felt('c1', P.ellipse(6, 17.75, 3.75, 1.6), { part: 'A', stitch: false, out: 0.45, shade: false }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

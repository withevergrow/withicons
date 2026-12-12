// forge/hand/plush/brain-circuit.mjs: the plush brain (same bubblegum silhouette and folds), a little smaller and to the
// left, with three sky circuit traces running out of its right side to sunflower solder dots.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

const BRAIN = 'M12 5.5 A3 3 0 0 0 6.5 6 A3.5 3.5 0 0 0 3.5 12 A3.5 3.5 0 0 0 6 18 A3.25 3.25 0 0 0 12 19 A3.25 3.25 0 0 0 18 18 A3.5 3.5 0 0 0 20.5 12 A3.5 3.5 0 0 0 17.5 6 A3 3 0 0 0 12 5.5 Z'
const K0 = 0.8, OX = 1.5, OY = 12
const s = ([x, y]) => [OX + (x - OX) * K0, OY + (y - OY) * K0]

export default function render(icon) {
  const P = ctxOf(icon)
  const fold = d => P.linesOf(d).map(l => l.map(s))
  const trace = pts => P.tube('c3', pts, 1.3, { part: 'A', stitch: false, out: 0.45 })
  const solder = (x, y) => P.felt('c2', P.circle(x, y, 1.6), { part: 'A', stitch: false, out: 0.45 })
  const pieces = [
    trace([[15, 8.25], [17.5, 8.25], [19.5, 5.75]]),
    trace([[16, 12], [20, 12]]),
    trace([[15, 15.75], [17.5, 15.75], [19.5, 18.25]]),
    P.felt('accent', P.scale(P.path(BRAIN), K0, OX, OY), { part: 'K', stitch: false }),
    P.thread(fold('M12 6.75 L12 18'), { w: 1, op: 0.8, part: 'K' }),
    P.thread(fold('M6.5 6.75 C7.5 7.5 8 8.25 8 9.5 M4.25 12 C5.75 12 7 12.75 7.5 14.25 M17.5 6.75 C16.5 7.5 16 8.25 16 9.5'), { w: 0.95, op: 0.8, part: 'K' }),
    solder(20.25, 4.75), solder(21, 12), solder(20.25, 19.25),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

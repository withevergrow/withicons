// forge/hand/plush/toaster.mjs: a retro tomato toaster with a rounded top, two wide sunflower toast slices with bready
// crowns popping out of its slots (A), a sky side lever in a sewn track, a sunflower dial (S) and two stubby feet.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'
const SOFT = { stitch: false, out: 0.5 }

export default function render(icon) {
  const P = ctxOf(icon)
  const slice = (x0, x1) => P.fillet(P.unite(P.rr(x0, 5.25, x1, 12, 0.6), P.ellipse((x0 + x1) / 2, 5, (x1 - x0) / 2 + 0.25, 1.9)), 0.4)
  const pieces = [
    P.felt('c2', slice(5, 10.75), { part: 'A', stitch: false }),
    P.felt('c2', slice(13.25, 19), { part: 'A', stitch: false }),
    P.felt('c3', P.pill(4.5, 18.5, 8, 21.5), { part: 'K', ...SOFT }),
    P.felt('c3', P.pill(16, 18.5, 19.5, 21.5), { part: 'K', ...SOFT }),
    P.felt('c1', P.rr(2.5, 9.25, 21.5, 20, [4, 4, 2.5, 2.5]), { part: 'K' }),
    P.flat('ink', P.pill(4.75, 9.25, 11, 10.5), { part: 'K', op: 0.55 }),
    P.flat('ink', P.pill(13, 9.25, 19.25, 10.5), { part: 'K', op: 0.55 }),
    P.thread([[[17.75, 12.75], [17.75, 17.5]]], { w: 0.8, role: 'ink', op: 0.45, part: 'K' }),
    P.felt('c3', P.pill(15.5, 13.25, 21.75, 15.5), { part: 'K', stitch: false, out: 0.45 }),
    ...P.button(7.75, 15.25, 2, 'c2', { part: 'S' }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

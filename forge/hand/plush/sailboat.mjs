// forge/hand/plush/sailboat.mjs — a sky mast carrying one tall cream mainsail and a small sunflower jib, both clear of a
// separate tomato hull, with a rolling sky wave tube underneath.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const wave = Array.from({ length: 25 }, (_, i) => { const x = 3 + 18 * i / 24; return [x, 20.75 + 0.8 * Math.sin((x - 3) / 4.5 * 2 * Math.PI)] })
  const pieces = [
    P.tube('c3', [[12.75, 2.25], [12.75, 15]], 1.6, { part: 'K', stitch: false, out: 0.5 }),
    P.felt('tint', P.poly([[11.25, 2.75], [11.25, 13], [3.75, 13]], [1.1, 0.8, 1.1]), { part: 'K' }),
    P.felt('c2', P.poly([[14.25, 5], [14.25, 13], [19.75, 13]], [1, 0.7, 1]), { part: 'K', stitch: false }),
    P.felt('c1', P.poly([[2.75, 14.75], [21.25, 14.75], [18.25, 18.5], [5.75, 18.5]], [0.9, 0.9, 1.3, 1.3]), { part: 'K', stitch: false }),
    P.tube('c3', wave, 1.8, { part: 'A', stitch: false, out: 0.5 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

// forge/hand/plush/mosque.mjs — a symmetric mosque: a mint onion dome with a sunflower crescent finial on sunflower
// walls with a sky arched door, flanked by two slim sky minarets with pointed mint caps.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const minaret = x => P.unite(P.rr(x - 1.25, 9.5, x + 1.25, 21.25, [0.4, 0.4, 0.5, 0.5]))
  const cap = x => P.poly([[x - 1.6, 9.75], [x, 5.5], [x + 1.6, 9.75]], [0.5, 0.8, 0.5])
  const dome = P.fillet(P.unite(P.circle(12, 11.75, 5.25), P.poly([[8.25, 9.5], [12, 4.5], [15.75, 9.5]], [0.5, 0.9, 0.5])), 1.2)
  const crescent = P.cut(P.circle(12, 2.75, 1.75), P.circle(12.9, 2.2, 1.4))
  const pieces = [
    P.felt('c3', P.unite(minaret(3.75), minaret(20.25)), { part: 'K', stitch: false }),
    P.felt('c4', P.unite(cap(3.75), cap(20.25)), { part: 'K', stitch: false, out: 0.5 }),
    P.felt('c4', dome, { part: 'K' }),
    P.felt('c2', P.rr(6.5, 14.25, 17.5, 21.25, [0.9, 0.9, 0.6, 0.6]), { part: 'K', stitch: false }),
    P.felt('c3', P.rr(10, 16.25, 14, 21.25, [2, 2, 0, 0]), { part: 'K', stitch: false, out: 0.5 }),
    P.felt('c2', crescent, { part: 'S', stitch: false, shade: false, out: 0.45 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

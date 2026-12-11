// forge/hand/plush/gulal.mjs — a sky bowl holding one clean, softly peaked tomato heap of colour powder, with three little puffs of
// sunflower, mint and bubblegum powder floating above it.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const bowl = P.round(P.unite(P.clip(P.ellipse(12, 13.5, 8.75, 7), P.rect(0, 13.5, 24, 24)), P.pill(2.75, 12.25, 21.25, 15)), 0.8)
  const pieces = [
    P.felt('c1', P.fillet(P.unite(P.ellipse(12, 13.25, 7.5, 5.75), P.poly([[7.25, 10], [12, 3.25], [16.75, 10]], [0.5, 1.4, 0.5])), 1.75), { part: 'A', stitch: false }),
    P.felt('c3', bowl, { part: 'K' }),
    P.felt('c2', P.circle(4.75, 6.25, 1.9), { part: 'S', stitch: false, out: 0.5 }),
    P.felt('c4', P.circle(19.5, 4.75, 2.1), { part: 'S', stitch: false, out: 0.5 }),
    P.felt('accent', P.circle(21, 9.5, 1.3), { part: 'S', stitch: false, out: 0.5 }),
  ]
  return compose(restoreParts(pieces, icon), icon)
}

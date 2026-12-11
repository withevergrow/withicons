// forge/hand/plush/lighthouse.mjs: a tapered tomato lighthouse with cream stripes on a sky sea strip, a sky gallery, a
// sunflower lamp room (A) under a sky cap roof, and four short sunflower beams at the sides (S).
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const tower = P.poly([[8.75, 20.25], [10.25, 11.5], [13.75, 11.5], [15.25, 20.25]], [0.4, 0.6, 0.6, 0.4])
  const ray = (a, b) => P.tube('c2', [a, b], 1.7, { part: 'S', stitch: false, out: 0.45, pinch: false })
  return compose(restoreParts([
    P.felt('c3', P.pill(2.5, 19.25, 21.5, 22), { part: 'K', stitch: false, pinch: false }),
    P.felt('c1', tower, { part: 'K', stitch: false }),
    P.flat('tint', P.clip(P.shrink(tower, 0.02), P.unite(P.rect(0, 13.25, 24, 15.25), P.rect(0, 17.25, 24, 19.25))), { part: 'K', op: 0.95 }),
    P.felt('c2', P.rr(10, 4.75, 14, 10, 0.6), { part: 'A', stitch: false }),
    P.felt('c3', P.rr(8.5, 9.75, 15.5, 11.75, 0.9), { part: 'K', stitch: false, pinch: false }),
    P.felt('c3', P.poly([[8.75, 5.5], [12, 1.75], [15.25, 5.5]], [0.6, 0.9, 0.6]), { part: 'K', stitch: false }),
    ray([7.25, 6], [4.25, 4.75]), ray([7.25, 9], [4.25, 10.25]), ray([16.75, 6], [19.75, 4.75]), ray([16.75, 9], [19.75, 10.25]),
  ], icon), icon)
}

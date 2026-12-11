// forge/hand/plush/dolphin.mjs: a chunky sky dolphin leaping in an arc: rounded melon forehead, a short beak, a cream
// belly, a knot eye, one dorsal fin, one pectoral fin and a two-lobed tail fluke.
import { ctxOf, restoreParts } from '../../styles/_plush-render.mjs'
import { compose } from '../../styles/_plush-compose.mjs'

export default function render(icon) {
  const P = ctxOf(icon)
  const body = P.fillet(P.path('M3.25 17 C5.5 10.5 9.75 6 15.25 6 C17.75 6 19.5 7.25 20.25 9 L22 9.75 C22.6 10.1 22.5 11.25 21.5 11.25 L18.75 11.25 C15.75 11.5 12.75 12.25 10.25 14.25 C8.5 15.75 7 17.5 6 19.25 Z'), 0.6)
  const belly = P.clip(body, P.path('M5 19.5 C7.5 15 11 12.5 16 11.25 L22 11 L22 13 L5 22 Z'))
  return compose(restoreParts([
    P.felt('c3', P.poly([[9, 8.75], [10.5, 3.5], [14, 6.75]], [0.8, 1, 0.8]), { part: 'A', stitch: false, out: 0.5 }),
    P.felt('c3', P.fillet(P.unite(P.lens(5, 18.5, 1, 15.5, 1.7), P.lens(5, 18.5, 2.75, 22.5, 1.7)), 0.4), { part: 'K', stitch: false, out: 0.5 }),
    P.felt('c3', body, { part: 'K' }),
    P.flat('tint', P.shrink(belly, 0.05), { part: 'K', op: 0.9 }),
    P.felt('c3', P.poly([[11.5, 12.75], [12, 17], [15.25, 12]], [0.8, 0.9, 0.8]), { part: 'A', stitch: false, out: 0.5 }),
    P.knot(17.5, 8.75, 0.8, 'ink', { part: 'K' }),
  ], icon), icon)
}

// forge/hand/pastel/plum-blossom.mjs — a plum branch: a curving lavender-brown bough with a twig, a big five-petal
// blush blossom (S) with a butter heart, a smaller blossom and two round buds; replaces a stiff single flower on a thin
// twig that shot off.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

const flower = (cx, cy, R, r, rot = -90) => P.unite(...P.ngon(cx, cy, R, 5, rot).map(([x, y]) => P.circle(x, y, r)), P.circle(cx, cy, R))
export default function render(icon) {
  const E = entriesOf([
    ['lavender.flat@K', P.bar([[2.75, 21.25], [7.5, 16.75], [12.5, 12.5]], 2), P.bar([[7.5, 16.75], [6.25, 12]], 1.5), P.bar([[10.25, 14.5], [16.5, 16.5]], 1.4), P.bar([[16.5, 7.5], [19.75, 4]], 1.4)],
    ['blush.flat@K', P.circle(17.5, 16.75, 1.35), P.circle(20.25, 3.5, 1.2)],
    ['blush@K', flower(5.75, 10.25, 1.85, 1.45, -80)],
    ['blush@S', flower(14.75, 9, 2.85, 2.15)],
    ['butter.flat@K', P.circle(5.75, 10.25, 0.85)],
    ['butter.flat@S', P.circle(14.75, 9, 1.3)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, {
    hues: { blush: deeper('blush'), butter: deeper('butter', 1), lavender: { ...swatch('#C9AEDF', '#8F6FB0', '#5C3F80'), rim: '#9F82BE' } },
    glint: true,
  })
}

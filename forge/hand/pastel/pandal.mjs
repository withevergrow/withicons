// forge/hand/pastel/pandal.mjs — a festival pandal: a blush tent roof with butter stripes, a scalloped fringe and a
// finial, four lavender posts, a hanging butter lamp (A) and a peach stage; the generated canopy over thin posts read
// as a table with a ruffle.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const roof = P.poly([[12, 2.25], [21.75, 8.75], [2.25, 8.75]], [1.25, 1, 1])
  const fringe = [3.75, 6.5, 9.25, 12, 14.75, 17.5, 20.25].map(x => P.circle(x, 8.9, 1.3))
  const stripes = P.clip(roof, P.join(P.poly([[12, 1], [6.25, 10], [4.25, 10]], 0), P.poly([[12, 1], [13, 10], [11, 10]], 0), P.poly([[12, 1], [19.75, 10], [17.75, 10]], 0)))
  const E = entriesOf([
    ['lavender.flat@K', ...[4.25, 9, 15, 19.75].map(x => P.rr(x - 0.8, 9, x + 0.8, 18.5, 0.4))],
    ['peach@K', P.rr(1.75, 17.75, 22.25, 21.75, 1.25)],
    ['butter.flat@A', P.seg2(12, 9.5, 12, 11.5, 0.6), P.drop(12, 13.6, 1.45, 12, 11.25, 0.5)],
    ['blush@K', P.unite(roof, ...fringe)],
    ['butter.flat@K', stripes, P.circle(12, 1.9, 1)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: { blush: deeper('blush'), lavender: deeper('lavender'), butter: deeper('butter'), peach: deeper('peach') }, glint: true })
}

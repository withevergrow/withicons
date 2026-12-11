// forge/hand/pastel/cloud-moon-rain.mjs — a rainy night: a large butter crescent moon (A) peeking from behind a sky cloud at the top left, with three even slanted sky rain strokes (S) under the cloud; the generated moon was cut away and the drops were specks.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const moon = P.cut(P.circle(7.75, 7.75, 5.5), P.circle(11.75, 10.25, 5))
  const sky = P.unite(P.pill(6, 11, 22, 16.75), P.circle(10.25, 12.75, 3.25), P.circle(14.75, 10, 4.75), P.circle(19, 13, 3.25))
  const E = entriesOf([
    ['butter@A', moon],
    ['cut', P.stroke(P.shapeD(sky), 2.4)],
    ['sky@K', sky],
    ['sky.flat@S', P.seg2(10.5, 18.75, 9.25, 21.5, 2), P.seg2(14.5, 18.75, 13.25, 21.5, 2), P.seg2(18.5, 18.75, 17.25, 21.5, 2)],
  ], icon)
  for (const e of E) e.rim = 0.8
  return paintEntries(E, { hues: { ...deeper(['sky']), ...deeper(['butter'], 1) }, glint: true })
}

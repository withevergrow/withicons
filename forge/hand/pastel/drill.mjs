// forge/hand/pastel/drill.mjs — a cordless power drill in profile facing right: a butter motor body, a slanted pistol
// grip with a lavender trigger, a lavender battery base, a paper chuck with ink jaws and a pointed lavender bit (A, it
// nudges forward); the generated drawing read as a hair dryer or a pistol.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const body = P.unite(
    P.rr(2.25, 4, 15.5, 11.25, [3.5, 1.5, 1.5, 2.5]),
    P.poly([[6.25, 10], [11.25, 10], [10.5, 18.25], [5.75, 18.25]], [0, 0, 0.75, 0.75]),
  )
  const E = entriesOf([
    ['butter@K', body],
    ['lavender@K', P.rr(3.5, 17.5, 13.25, 21.25, 1.5)],
    ['lavender.flat@K', P.rr(11.75, 11.5, 13.5, 14.5, [0.4, 0.9, 0.9, 0.4])],
    ['paper@A', P.rr(15, 5, 18.75, 10.25, [0.75, 1.5, 1.5, 0.75])],
    ['ink@A', P.seg2(16.4, 6.25, 16.4, 9, 0.9), P.seg2(17.6, 6.25, 17.6, 9, 0.9)],
    ['lavender.flat@A', P.poly([[18.5, 6.6], [21.25, 6.6], [22.75, 7.6], [21.25, 8.65], [18.5, 8.65]], 0.35)],
    ['ink', P.seg2(4.5, 6.75, 8, 6.75, 1.2), P.seg2(4.5, 8.5, 8, 8.5, 1.2)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: { butter: deeper('butter'), lavender: deeper('lavender') }, glint: true })
}

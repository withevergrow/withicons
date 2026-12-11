// forge/hand/pastel/baggage-claim.mjs — baggage claim: a peach suitcase with a handle and two straps (A, it rides) sitting on a lavender conveyor slab with a row of paper rollers on two short legs; the generated drawing read as luggage on a stand.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const E = entriesOf([
    ['lavender.flat@K', P.rr(5, 19, 7, 22, 0.75), P.rr(17, 19, 19, 22, 0.75)],
    ['lavender@K', P.pill(1.75, 15.75, 22.25, 20.25)],
    ['paper.flat@K', ...[4.5, 8.75, 13, 17.25].map(x => P.circle(x + 1.125, 18, 1))],
    ['peach.flat@A', P.stroke('M9.75 7 V5.25 Q9.75 4 11 4 H13 Q14.25 4 14.25 5.25 V7', 1.6)],
    ['peach@A', P.rr(5.5, 6.5, 18.5, 14.75, 2)],
    ['ink@A', P.seg2(8.75, 8.75, 8.75, 12.5, 1), P.seg2(15.25, 8.75, 15.25, 12.5, 1)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['peach', 'lavender']), glint: true })
}

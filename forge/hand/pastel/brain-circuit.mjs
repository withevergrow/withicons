// forge/hand/pastel/brain-circuit.mjs — the family blush brain (two lobes, ink folds) set to the left, with three clean
// lavender circuit traces (A) leaving its right side, the outer two stepping out on 45-degree elbows, each ending in a
// round pad; the generated drawing spilled a cloud of bubbles out of the brain.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const T = s => P.move(P.scale(s, 0.84, 12, 12), -3, 0)
  const brain = T(P.join(P.circle(8.5, 8, 5), P.circle(15.5, 8, 5), P.circle(6.75, 13.75, 5), P.circle(17.25, 13.75, 5), P.rr(6.5, 9, 17.5, 20.5, 4.5)))
  const E = entriesOf([
    ['blush@K', P.unite(brain)],
    ['ink@K', T(P.seg2(12, 5, 12, 19.25, 1.6)),
      T(P.stroke('M5.5 11 C7.5 10.75 8.75 12 8.75 14', 1.4)), T(P.stroke('M18.5 11 C16.5 10.75 15.25 12 15.25 14', 1.4)),
      T(P.stroke('M8.25 5.75 C8.25 7 9 8 10 8.25', 1.4)), T(P.stroke('M15.75 5.75 C15.75 7 15 8 14 8.25', 1.4))],
    ['cut', P.circle(16.25, 6.5, 1.7), P.circle(16.25, 17.5, 1.7), P.rr(15.5, 10.75, 17.5, 13.25, 1)],
    ['lavender.flat@A',
      P.bar([[16, 6.75], [17.25, 6.75], [18.75, 5.25]], 1.6), P.circle(20.25, 4.5, 1.75),
      P.seg2(16.25, 12, 19, 12, 1.6), P.circle(20.5, 12, 1.75),
      P.bar([[16, 17.25], [17.25, 17.25], [18.75, 18.75]], 1.6), P.circle(20.25, 19.5, 1.75)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: { blush: deeper('blush'), lavender: deeper('lavender') }, glint: true })
}

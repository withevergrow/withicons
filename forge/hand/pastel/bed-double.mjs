// forge/hand/pastel/bed-double.mjs — a double bed seen from the foot: a tall lavender headboard, two paper pillows side by side (A), a peach duvet with a folded-back paper hem, and short lavender legs; the generated peach block with arches read as a sofa.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const E = entriesOf([
    ['lavender@K', P.rr(2.75, 3.5, 21.25, 13, [3, 3, 0, 0])],
    ['lavender.flat@K', P.rr(3, 17, 5.5, 21, [0, 0, 0.9, 0.9]), P.rr(18.5, 17, 21, 21, [0, 0, 0.9, 0.9])],
    ['paper.flat@A', P.rr(4.75, 7.25, 11.25, 11.5, 1.75), P.rr(12.75, 7.25, 19.25, 11.5, 1.75)],
    ['peach@K', P.rr(1.75, 11, 22.25, 18.25, [1.5, 1.5, 1.75, 1.75])],
    ['paper.flat@K', P.rr(1.75, 11, 22.25, 13.5, [1.5, 1.5, 0.5, 0.5])],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['peach', 'lavender']), glint: true })
}

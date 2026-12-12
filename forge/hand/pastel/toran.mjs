// forge/hand/pastel/toran.mjs — a door-top toran: a peach bar studded with butter dots, and three strands (A) of
// marigold beads, butter over peach, each ending in a mint mango leaf with an inked vein, the middle one longest;
// the generated thin beam with drooping loops read as a pair of trousers.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const strand = (x, y1) => [P.circle(x, 7.25, 1.6), P.circle(x, 10.25, 1.35), P.lens(x, 11.25, x, y1, 2.35)]
  const S = [strand(4.75, 18.5), strand(12, 21.5), strand(19.25, 18.5)]
  const E = entriesOf([
    ['mint@A', ...S.map(s => s[2])],
    ['ink@A', P.stroke('M4.75 13V17M12 13V20M19.25 13V17', 0.7)],
    ['peach.flat@A', ...S.map(s => s[1])],
    ['butter.flat@A', ...S.map(s => s[0])],
    ['peach@K', P.rr(1.75, 2.5, 22.25, 5.5, 1.5)],
    ['butter.flat@K', ...[4.75, 8.375, 12, 15.625, 19.25].map(x => P.circle(x, 4, 0.75))],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: { peach: deeper('peach'), butter: deeper('butter', 1), mint: deeper('mint') }, glint: true })
}

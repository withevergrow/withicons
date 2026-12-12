// forge/hand/pastel/vacuum.mjs — a canister vacuum: a peach body on a lavender wheel, a lavender hose (A) arching up to a sky wand that runs down to a wide butter floor brush; the generated yellow blob on a pole read as a lamp or a shoe.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const E = entriesOf([
    ['lavender.flat@A', P.stroke('M9.5 11.5 C9.5 6.5 12 4 15.5 4.5', 2)],
    ['sky.flat@K', P.seg2(15.75, 4.5, 18.25, 17.5, 1.75), P.pill(14.25, 3.25, 17.5, 5.5)],
    ['butter@K', P.rr(14.25, 17.25, 22.25, 20.75, [1.75, 1.75, 0.9, 0.9])],
    ['peach@K', P.path('M1.75 19.5 V15.5 A4.5 4.5 0 0 1 6.25 11 H8.75 A4.5 4.5 0 0 1 13.25 15.5 V19.5 Z')],
    ['ink@K', P.pill(7.5, 13.5, 11, 14.75)],
    ['cut', P.circle(5.5, 19, 3.25)],
    ['lavender@K', P.circle(5.5, 19, 2.5)],
    ['paper.flat@K', P.circle(5.5, 19, 0.9)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['peach', 'lavender', 'sky', 'butter']), glint: true })
}

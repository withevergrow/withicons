// forge/hand/pastel/iron.mjs — a clothes iron in profile: a pointed lavender soleplate, a peach body with a butter dial, an open handle arch with a clear gap above, and two sky steam puffs rising from the nose (A); the generated lump with feet read as a shoe.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const E = entriesOf([
    ['lavender.flat@K', P.stroke('M10.25 10.5 V7.5 A2 2 0 0 1 12.25 5.5 H19 A2 2 0 0 1 21 7.5 V10.5', 2.25)],
    ['peach@K', P.path('M2.5 16.75 C3 12.75 6.5 10 11 10 H19.75 A2 2 0 0 1 21.75 12 V16.75 Z')],
    ['butter.flat@K', P.circle(16.25, 13.25, 1.6)],
    ['lavender@K', P.path('M2.25 16.25 H22.25 V18.5 A1.5 1.5 0 0 1 20.75 20 H5.5 C3.5 20 2 18.5 2.25 16.25 Z')],
    ['sky.flat@A', P.stroke('M4.5 9.5 C3.25 8.5 5.25 7.25 4 6', 1.5), P.stroke('M7.75 7.5 C6.5 6.5 8.5 5.25 7.25 4', 1.5)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['peach', 'lavender', 'butter', 'sky']), glint: true })
}

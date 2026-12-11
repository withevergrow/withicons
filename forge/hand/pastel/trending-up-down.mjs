// forge/hand/pastel/trending-up-down.mjs — up and down trends stacked: a mint zigzag climbing into a square arrowhead at the top and a blush zigzag falling into one at the bottom (A), at the trending-up glyph weight; the generated crossed lines read as shuffle.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const W = 2.75
  const up = P.join(P.bar([[3.25, 9.75], [8, 5.5], [12.25, 9.5], [18.5, 3.25]], W), P.bar([[14, 3.25], [18.5, 3.25], [18.5, 7.75]], W))
  const down = P.join(P.bar([[3.25, 14.25], [8, 18.5], [12.25, 14.5], [18.5, 20.75]], W), P.bar([[14, 20.75], [18.5, 20.75], [18.5, 16.25]], W))
  const E = entriesOf([
    ['mint@K', up],
    ['blush@A', down],
  ], icon)
  for (const e of E) e.rim = 0.8
  return paintEntries(E, { hues: deeper(['mint', 'blush']), glint: true })
}

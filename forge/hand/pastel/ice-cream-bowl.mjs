// forge/hand/pastel/ice-cream-bowl.mjs — a sundae: mint and butter scoops with a blush scoop in front (A, they sway), a deep cherry on top, sitting in a lavender bowl with a rim and a foot; the generated dome on a bowl read as a hat.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const E = entriesOf([
    ['mint@A', P.circle(7.75, 10.75, 3.5)],
    ['butter@A', P.circle(16.25, 10.75, 3.5)],
    ['blush@A', P.circle(12, 8.75, 4)],
    ['ink@A', P.stroke('M12 4.75 C12.25 3.5 13 2.5 14.25 2', 0.9)],
    ['blush.deep@A', P.circle(12, 4.75, 1.6)],
    ['lavender@K', P.unite(P.path('M3.25 13 H20.75 C20.75 17.75 16.75 20.5 12 20.5 C7.25 20.5 3.25 17.75 3.25 13 Z'), P.rr(8.75, 19.5, 15.25, 21.75, 1))],
    ['lavender.flat@K', P.pill(2.25, 12, 21.75, 14.5)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['mint', 'butter', 'blush', 'lavender']), glint: true })
}

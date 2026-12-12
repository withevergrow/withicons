// forge/hand/pastel/dragon-head.mjs — the pastel Chinese dragon head in profile: a mint head with a long upturned snout,
// two big branched butter horns sweeping back, a spiky blush mane, one big eye under a butter brow, a fang, and two long
// butter whiskers curling from the nose (A); the generated mask was a busy pink face that read as a cow.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const { circle, ellipse, unite, stroke, rr, poly } = Prim
  const head = unite(circle(8.75, 12, 5), rr(8, 9.75, 20, 16, [2.5, 3, 3, 2]), circle(19, 10.25, 2))
  const tuft = (pts) => poly(pts, [1, 0.9, 1])
  const E = entriesOf([
    ['blush@K', tuft([[5, 8.5], [0.75, 9.25], [4.75, 12.5]]), tuft([[4.25, 12], [0.5, 14.5], [4.75, 16]]), tuft([[5, 15], [2, 19.25], [7, 17.75]]), circle(5, 13, 2.75)],
    ['butter@K', stroke('M6.75 8 C5.5 5.5 3.75 4.5 2 4.5 M4.4 5 C4.6 3.9 4.2 3 3.6 2.4', 1.9), stroke('M10 7.25 C10 4.5 9 2.75 7 2 M9.75 4.25 C10.6 3.6 11.1 2.7 11.25 1.75', 1.9)],
    ['mint@K', head],
    ['paper@K', ellipse(11, 11.25, 1.9, 1.75)],
    ['ink@K', circle(11.5, 11.25, 1.05)],
    ['butter.flat@K', stroke('M9 8.9 C10.5 8.25 12 8.4 13.25 9.25', 1.1)],
    ['ink@K', stroke('M12.75 14.5 C15 14.9 17.5 14.8 20 14', 0.9), circle(19.6, 10.1, 0.55)],
    ['paper.flat@K', poly([[14.25, 14.6], [15.75, 14.75], [15, 16.6]], 0.9)],
    ['butter.flat@A', stroke('M20.75 9.5 C22.5 9 23.25 7.25 22.25 5.75', 1.1), stroke('M19.5 16.25 C20 18.5 21.75 19.25 22 21.5', 1.1)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['mint', 'butter', 'blush'], 0.9), roles: { mint: 'c1' }, glint: true })
}

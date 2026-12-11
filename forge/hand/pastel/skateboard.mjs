// forge/hand/pastel/skateboard.mjs — a skateboard in profile: a long flat peach deck with kicked-up nose and tail, lavender trucks under it and two small butter wheels (A) with hubs; the generated curved deck on big wheels read as a hammock.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const E = entriesOf([
    ['lavender.flat@K', P.poly([[5.25, 12.5], [8.75, 12.5], [7.75, 15.5], [6.25, 15.5]], 0.9), P.poly([[15.25, 12.5], [18.75, 12.5], [17.75, 15.5], [16.25, 15.5]], 0.9)],
    ['peach@K', P.unite(P.pill(3.75, 10.75, 20.25, 13.25), P.seg2(2.25, 8.75, 4.75, 12, 2.5), P.seg2(21.75, 8.75, 19.25, 12, 2.5))],
    ['butter@A', P.circle(7, 17.25, 2.25), P.circle(17, 17.25, 2.25)],
    ['ink@A', P.circle(7, 17.25, 0.75), P.circle(17, 17.25, 0.75)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['peach', 'lavender', 'butter']), glint: true })
}

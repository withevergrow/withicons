// forge/hand/pastel/chart-waterfall.mjs — a waterfall chart: a sky start bar, a mint rise and a blush fall floating on the steps, a sky total bar, each step starting where the last one ended, on a lavender baseline; the generated bars had no floating-step logic.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const b = [[3, 6.75], [7.75, 11.5], [12.5, 16.25], [17.25, 21]]
  const R = [1.25, 1.25, 0.4, 0.4], F = 1.1
  const E = entriesOf([
    ['sky@K', P.rr(b[0][0], 9.5, b[0][1], 19.5, R), P.rr(b[3][0], 13, b[3][1], 19.5, R)],
    ['mint@K', P.rr(b[1][0], 3.5, b[1][1], 9.5, F)],
    ['blush@K', P.rr(b[2][0], 3.5, b[2][1], 13, F)],
    ['lavender@K', P.rr(2.25, 18.75, 21.75, 21.75, 1.5)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['sky', 'mint', 'blush', 'lavender']), glint: true })
}

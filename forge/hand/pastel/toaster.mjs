// forge/hand/pastel/toaster.mjs — a pastel toaster: a sky chrome-like body with two dark slots on top, two butter toast tops (A, they pop) rising out of them, a peach lever on the side, a butter dial and lavender feet; the generated box read as a lunchbox.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const toast = x => P.unite(P.rr(x + 0.4, 5.5, x + 5.1, 12, 0.5), P.circle(x + 1.75, 5.25, 1.85), P.circle(x + 3.75, 5.25, 1.85))
  const E = entriesOf([
    ['butter@A', toast(4.75), toast(12.75)],
    ['lavender.flat@K', P.rr(4.5, 19, 7, 21.5, 0.75), P.rr(15, 19, 17.5, 21.5, 0.75)],
    ['peach.flat@K', P.rr(18.5, 12.75, 22.75, 14.75, 1)],
    ['sky@K', P.rr(1.75, 10, 20.25, 20.25, 3)],
    ['ink@K', P.pill(4.25, 10.75, 10.75, 12), P.pill(12.25, 10.75, 18.75, 12)],
    ['peach.flat@K', P.circle(6.25, 16.25, 1.6)],
    ['ink@K', P.pill(10, 15.5, 17, 16.75)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['sky', 'butter', 'peach', 'lavender']), glint: true })
}

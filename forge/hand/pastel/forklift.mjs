// forge/hand/pastel/forklift.mjs — the pastel forklift: a butter body with a lavender driver cage, an upright mast and an
// L fork (A) at the front, and a big rear wheel and a smaller front wheel in their moats; the generated cab, mast and
// thin fork were disconnected.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const paint = (E, names) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shade' && e.hue !== 'paper') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { rr, seg2, bar, circle, poly } = Prim
  const r = [6.25, 18], f = [13.75, 18.75]
  const E = entriesOf([
    ['lavender.flat@K', bar([[4.5, 11], [5.5, 4.25], [12.75, 4.25], [14, 11]], 1.6), seg2(16.75, 2.75, 16.75, 20.5, 2)],
    ['butter@K', poly([[2, 11], [14.5, 11], [15.75, 13], [15.75, 18.25], [2, 18.25]], [1.75, 0.9, 1, 1, 1.75])],
    ['sky.well@K', rr(6.75, 6.25, 11.75, 10, 1)],
    ['peach.flat@A', seg2(18.75, 12, 18.75, 20, 1.6), seg2(18.75, 20, 22.25, 20, 1.6)],
    ['cut', circle(...r, 4), circle(...f, 3.2)],
    ['lavender@K', circle(...r, 3), circle(...f, 2.2)],
    ['paper.flat@K', circle(...r, 1.1), circle(...f, 0.85)],
  ], icon)
  return paint(E, ['butter', 'lavender', 'sky', 'peach'])
}

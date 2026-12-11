// forge/hand/pastel/boxing-glove.mjs — a boxing glove: a round blush fist with a separate thumb (A) set off by a crease, above a sky cuff band with paper laces; the generated peach lump with a hook read as a mitten.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const E = entriesOf([
    ['sky@K', P.rr(7.5, 15, 18.25, 21.75, [0.6, 0.6, 2, 2])],
    ['paper.flat@K', P.seg2(10.25, 17.5, 15.5, 19.5, 1.1), P.seg2(10.25, 19.5, 15.5, 17.5, 1.1)],
    ['blush@K', P.path('M8 15.75 V9.25 A6.75 6.75 0 0 1 14.75 2.5 A5 5 0 0 1 19.75 7.5 V12.5 A3.25 3.25 0 0 1 16.5 15.75 Z')],
    ['cut', P.rr(3, 8.5, 12, 15, 3.25)],
    ['blush@A', P.rr(3.75, 9.25, 11.25, 14.25, 2.5)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['blush', 'sky', 'paper']), glint: true })
}

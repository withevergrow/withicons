// forge/hand/pastel/roller-coaster.mjs — the pastel roller coaster: a lavender track climbing a hill, dropping into a
// full loop and running out, on sky trestle posts, with a peach car (S) cresting the hill; the generated squiggle legs
// read as letters.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const paint = (E, names) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shade' && e.hue !== 'paper') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { rr, seg2, stroke, ring, circle, join } = Prim
  const E = entriesOf([
    ['sky.flat@K', seg2(4.25, 13, 4.25, 21, 1.5), seg2(8.5, 8, 8.5, 21, 1.5), seg2(12.25, 13.5, 12.25, 21, 1.5),
      seg2(17.5, 18, 17.5, 21, 1.5), seg2(21.5, 18, 21.5, 21, 1.5)],
    ['lavender@K', stroke('M1.75 16 C4.5 16 5 7 8.5 7 C12 7 12.25 17.25 15.5 17.25 H22.25', 2.25), ring(17.5, 13.25, 4.9, 2.9)],
    ['peach@S', rr(5.5, 2.5, 11.5, 5.5, [1.75, 1.25, 0.9, 0.9])],
  ], icon)
  return paint(E, ['lavender', 'sky', 'peach'])
}

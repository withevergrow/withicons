// forge/hand/pastel/lamp-ceiling.mjs — a pendant ceiling lamp: a lavender ceiling plate and stem, a wide flared peach shade, a butter bulb peeking under its rim and three short butter rays (A); the generated dome with detached dashes read as a bell.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const E = entriesOf([
    ['lavender@K', P.pill(7.5, 1.75, 16.5, 3.75)],
    ['lavender.flat@K', P.rr(11.1, 3, 12.9, 8.5, 0.6)],
    ['butter@A', P.circle(12, 14, 2.75)],
    ['peach@K', P.path('M10 7.5 H14 C17.5 8.25 20.75 11 21.5 14.25 H2.5 C3.25 11 6.5 8.25 10 7.5 Z')],
    ['butter.flat@A', P.seg2(12, 18.75, 12, 21.5, 1.75), P.seg2(7, 17.75, 5.25, 20, 1.75), P.seg2(17, 17.75, 18.75, 20, 1.75)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['lavender', 'peach', 'butter']), glint: true })
}

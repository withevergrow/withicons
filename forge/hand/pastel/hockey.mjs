// forge/hand/pastel/hockey.mjs — an ice hockey stick and puck: a butter stick on a slant with a blush grip tape knob and a flat blade, and a separate lavender puck (A) with an ink top face set clear of the blade; the generated drawing read as a leg.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const E = entriesOf([
    ['butter@K', P.join(P.seg2(16.25, 3, 9.25, 17.5, 2.25), P.path('M8.25 15.75 L10.5 16.75 L10.5 18.75 H14 A1.25 1.25 0 0 1 14 21.25 H8 A1.75 1.75 0 0 1 6.5 18.75 Z'))],
    ['blush.flat@K', P.seg2(16.25, 3, 14.75, 6.1, 2.75)],
    ['lavender@A', P.rr(16.25, 16.75, 22, 21.25, 1.75)],
    ['ink@A', P.pill(17.25, 17.5, 21, 18.75)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['butter', 'blush', 'lavender']), glint: true })
}

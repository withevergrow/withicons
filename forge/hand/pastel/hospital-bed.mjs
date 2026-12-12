// forge/hand/pastel/hospital-bed.mjs — a chunky hospital bed in profile: a lavender headboard carrying a paper plate with a blush plus (S), a peach mattress slab with its head raised, a lavender frame with a footboard, and two wheels; the generated thin frame read as a line drawing.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const E = entriesOf([
    ['lavender@K', P.rr(1.75, 3, 8.25, 20, 1.75), P.rr(19.25, 10.5, 22, 18, [1, 1, 0.5, 0.5]), P.rr(6.5, 15, 22, 18, [0, 0.75, 1, 1])],
    ['lavender.flat@K', P.circle(10, 20.25, 1.6), P.circle(18.5, 20.25, 1.6)],
    ['paper.flat@S', P.rr(2.75, 4.25, 7.25, 8.75, 1)],
    ['blush.deep@S', P.join(P.seg2(5, 5.1, 5, 7.9, 1.5), P.seg2(3.6, 6.5, 6.4, 6.5, 1.5))],
    ['peach@K', P.path('M8.75 15.25 V9.75 C8.75 8.5 9.75 8 10.75 8.5 L13.5 10.25 C14 10.75 14.5 11 15.25 11 H18.25 C19 11 19.25 11.5 19.25 12.25 V15.25 Z')],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['lavender', 'peach', 'blush']), glint: true })
}

// forge/hand/pastel/fishing-rod.mjs — a fishing rod: a butter rod on the diagonal with a lavender cork grip, a peach reel disc with a paper hub, and a sky line (A) dropping from the tip to a clear lavender J hook (A); the generated drawing overlapped into scribbles.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const E = entriesOf([
    ['butter.flat@K', P.seg2(4.5, 19.5, 16.5, 3.25, 1.6)],
    ['lavender@K', P.seg2(2.75, 21.75, 6.25, 17, 2.75)],
    ['peach@K', P.circle(9.5, 17.75, 2.6)],
    ['paper.flat@K', P.circle(9.5, 17.75, 0.9)],
    ['sky.flat@A', P.stroke('M16.5 3.25 C18.5 3.25 19.5 4.5 19.5 6.5 V13', 1.1)],
    ['lavender.flat@A', P.stroke('M19.5 12.5 V17.25 A2 2 0 0 1 15.5 17.25 V15.75', 1.6), P.poly([[14.5, 16.5], [15.5, 14.5], [16.5, 16.5]], 0.9)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['butter', 'lavender', 'peach', 'sky']), glint: true })
}

// forge/hand/pastel/whistle.mjs — a referee whistle: a round sky chamber with an ink sound hole, a squared mouthpiece reaching right with an air slot, and a small lavender lanyard ring (A) floating clear of it; the generated pink body and ring merged.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const E = entriesOf([
    ['lavender.flat@A', P.ring(4.5, 4.75, 2.4, 1.1)],
    ['sky@K', P.unite(P.circle(9, 14, 6.25), P.rr(9, 7.75, 22, 12.75, [1.25, 1.25, 1.25, 0]))],
    ['ink@K', P.circle(9, 14, 1.9), P.pill(13.25, 7.75, 16.25, 9.25)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['sky', 'lavender']), glint: true })
}

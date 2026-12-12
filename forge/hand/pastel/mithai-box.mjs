// forge/hand/pastel/mithai-box.mjs — an open sweet box: a blush lid propped behind with a lavender ribbon and bow,
// two diamond kaju katli in butter with a paper foil dot (A) peeking over the box, and a peach box front; the generated
// flat box with a cut top did not read as sweets.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const katli = (cx, cy) => P.poly([[cx, cy - 3.25], [cx + 3.5, cy], [cx, cy + 3.25], [cx - 3.5, cy]], 1)
  const E = entriesOf([
    ['blush@K', P.poly([[4, 11], [20, 11], [18.75, 3.5], [5.25, 3.5]], [0.5, 0.5, 1.25, 1.25])],
    ['lavender.flat@K', P.rr(11, 3.5, 13, 11, 0), P.lens(12, 4, 8.25, 2.5, 1.1), P.lens(12, 4, 15.75, 2.5, 1.1)],
    ['butter@A', katli(8.25, 10.75), katli(15.75, 10.75)],
    ['paper.flat@A', P.circle(8.25, 10.5, 0.8), P.circle(15.75, 10.5, 0.8)],
    ['peach@K', P.rr(2.75, 13.75, 21.25, 21.5, 2)],
    ['peach.flat@K', P.rr(2.25, 13, 21.75, 15, 0.9)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: { peach: deeper('peach'), blush: deeper('blush'), lavender: deeper('lavender'), butter: deeper('butter') }, glint: true })
}

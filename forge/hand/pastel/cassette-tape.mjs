// forge/hand/pastel/cassette-tape.mjs — the pastel cassette: a lavender shell with a butter label strip on top, a sky
// tape window holding two spoked paper reels (A) joined by the tape, and a trapezoid head-guide at the base with two
// holes; the generated one read as a robot face.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const paint = (E, names) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shade' && e.hue !== 'paper') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { rr, ring, poly, seg2, circle, around, join } = Prim
  const reel = (cx, cy) => join(ring(cx, cy, 2, 0.75), around(seg2(cx, cy - 0.75, cx, cy - 1.5, 0.7), 3, cx, cy))
  const E = entriesOf([
    ['lavender@K', rr(1.75, 4, 22.25, 20, 2.25)],
    ['butter.flat@K', rr(4.25, 6, 19.75, 8.25, 1)],
    ['sky.well@K', rr(4.75, 9.5, 19.25, 14.75, 2.5)],
    ['paper.flat@A', reel(8.5, 12.1), reel(15.5, 12.1)],
    ['lavender.flat@K', poly([[6.5, 20], [7.75, 16.5], [16.25, 16.5], [17.5, 20]], [0, 0.9, 0.9, 0])],
    ['ink', circle(10, 18.4, 0.65), circle(14, 18.4, 0.65)],
  ], icon)
  return paint(E, ['lavender', 'sky', 'butter'])
}

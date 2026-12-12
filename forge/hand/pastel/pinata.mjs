// forge/hand/pastel/pinata.mjs — the pastel pinata: a blush donkey (long neck, snout, ears, legs) banded with butter and
// mint fringe stripes, hanging on a string (A) from a lavender stick; the generated one read as a horse or a table.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const paint = (E, names) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shade' && e.hue !== 'paper') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { rr, seg2, unite, clip, rect, circle, join } = Prim
  const body = unite(
    rr(3.75, 10.5, 15.75, 16.25, 2),
    rr(12.5, 6, 16, 12, [1.25, 1.25, 0, 0]),
    rr(12.5, 5.5, 20.75, 9.25, [1.5, 2, 2, 1.25]),
    seg2(6.25, 15, 6.25, 20.5, 2.5), seg2(13.5, 15, 13.5, 20.5, 2.5),
    seg2(13.75, 6, 13.25, 3, 1.75), seg2(15.5, 6, 16.25, 3.25, 1.75),
  )
  const band = (y0, y1) => clip(body, rect(0, y0, 24, y1))
  const E = entriesOf([
    ['lavender.flat@deco', seg2(4, 2.5, 11.5, 2.5, 1.75)],
    ['lavender.flat@A', seg2(9, 2.5, 9, 10.75, 1.1)],
    ['blush@K', body],
    ['butter.flat@K', band(12, 13.25)],
    ['mint.flat@K', band(14.25, 15.5)],
    ['ink', circle(18, 7, 0.7)],
    ['blush.flat@K', seg2(3.75, 12, 2.25, 14.75, 1.5)],
  ], icon)
  return paint(E, ['blush', 'lavender', 'butter', 'mint'])
}

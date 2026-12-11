// forge/hand/pastel/satellite.mjs — a level satellite: a butter body with a peach dish below, two flat sky solar
// panels on struts left and right with inked cell lines, and lavender signal arcs (S) under the dish; the generated
// rotated body with diagonal panels read as a bandage.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const panel = (x0, x1) => P.rr(x0, 8.5, x1, 14, 0.75)
  const E = entriesOf([
    ['lavender.flat@K', P.seg2(6.5, 11.25, 17.5, 11.25, 1.25)],
    ['sky@K', panel(1.5, 7.25), panel(16.75, 22.5)],
    ['ink@K', P.stroke('M3.4 8.9V13.6M5.35 8.9V13.6M18.65 8.9V13.6M20.6 8.9V13.6', 0.7), P.stroke('M1.9 11.25H6.85M17.15 11.25H22.1', 0.7)],
    ['lavender.flat@K', P.seg2(12, 15.5, 12, 17, 1.1)],
    ['butter@K', P.rr(9.25, 6.75, 14.75, 15.75, 1.5)],
    ['paper.flat@K', P.circle(12, 9.5, 1.25)],
    ['peach@K', P.cap(8.75, 17, 15.25, 17, 2.25)],
    ['peach.flat@K', P.circle(12, 3.25, 1), P.seg2(12, 4, 12, 6.75, 0.8)],
    ['lavender.flat@S', P.arc(12, 15.25, 5.25, 62, 118, 1.2), P.arc(12, 15.25, 7.25, 66, 114, 1.2)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: { butter: deeper('butter'), sky: deeper('sky'), peach: deeper('peach'), lavender: deeper('lavender') }, glint: true })
}

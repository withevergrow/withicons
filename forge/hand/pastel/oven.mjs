// forge/hand/pastel/oven.mjs — a front-view oven: a peach cabinet with a paper control strip holding two lavender
// knobs and a butter dial, a lavender door handle, and a big sky window (A, the glow) with a cake on a tray inside;
// the generated box with a top handle read as a TV or a radio.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const E = entriesOf([
    ['lavender.flat@K', P.rr(5, 19.5, 8, 22, 0.9), P.rr(16, 19.5, 19, 22, 0.9)],
    ['peach@K', P.rr(2.75, 2.5, 21.25, 20.75, 2.5)],
    ['paper.flat@K', P.rr(4.5, 4, 19.5, 7.75, 1.25)],
    ['lavender.flat@K', P.circle(7, 5.875, 1.15), P.circle(10.25, 5.875, 1.15)],
    ['butter.flat@K', P.rr(13.25, 5, 17.75, 6.75, 0.85)],
    ['lavender.flat@K', P.pill(6.5, 9, 17.5, 10.5)],
    ['sky.well@A', P.rr(5.5, 12, 18.5, 18.75, 1.75)],
    ['butter.flat@A', P.rr(7, 16.25, 17, 17.25, 0.5)],
    ['blush.flat@A', P.cap(9, 16.25, 15, 16.25, 2.5)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: { peach: deeper('peach'), lavender: deeper('lavender'), butter: deeper('butter'), sky: deeper('sky'), blush: deeper('blush') }, glint: true })
}

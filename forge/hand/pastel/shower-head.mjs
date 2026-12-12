// forge/hand/pastel/shower-head.mjs — a shower: a lavender arm from the wall to a round tilted head with a paper
// nozzle face, and sky drops (S) falling straight down in three lines; the generated pink dome over square drops read
// as a mushroom or a jellyfish.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const cx = 10.75, cy = 10, r = 5.25, a = -50
  const face = [-140, 40].map(t => [cx + r * Math.cos(t * Math.PI / 180), cy + r * Math.sin(t * Math.PI / 180)])
  const at = t => [face[0][0] + (face[1][0] - face[0][0]) * t, face[0][1] + (face[1][1] - face[0][1]) * t]
  const drops = [[0.2, [11.75, 15, 18.25]], [0.5, [13.5, 16.75, 20]], [0.8, [15.5, 18.75, 22]]]
    .flatMap(([t, ys]) => ys.map(y => { const x = Math.round(at(t)[0] * 4) / 4; return P.drop(x, y, 0.95, x, y - 1.5, 0.35) }))
  const E = entriesOf([
    ['lavender.flat@K', P.bar([[14.5, 5.5], [16.75, 3], [21, 3]], 1.75), P.rr(20.5, 1.25, 22.75, 4.75, 0.9)],
    ['lavender@K', P.segment(cx, cy, r, a - 90, a + 90)],
    ['paper.flat@K', P.seg2(...face[0], ...face[1], 1.6)],
    ['sky.flat@S', ...drops],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: { lavender: deeper('lavender'), sky: deeper('sky', 1) }, glint: true })
}

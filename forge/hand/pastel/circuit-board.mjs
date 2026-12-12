// forge/hand/pastel/circuit-board.mjs — the pastel circuit board: a mint PCB with orthogonal butter traces (A) ending in round solder pads and one lavender chip square.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names) => { for (const e of E) if (e.mode !== 'ink') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { rr, circle, bar } = Prim
  const pads = [[6.5, 6.5], [11.5, 6], [6.5, 17.5], [17.5, 6.5]]
  const E = entriesOf([
    ['mint@K', rr(2.5, 2.5, 21.5, 21.5, 3)],
    ['butter.flat@A', bar([[6.5, 6.5], [6.5, 11], [12, 11]], 1.4), bar([[11.5, 6], [11.5, 8.75], [15, 8.75], [15, 12]], 1.4),
      bar([[6.5, 17.5], [6.5, 14.5], [12, 14.5]], 1.4), bar([[17.5, 6.5], [17.5, 12]], 1.4),
      ...pads.map(p => circle(p[0], p[1], 1.6))],
    ['ink@A', ...pads.map(p => circle(p[0], p[1], 0.6))],
    ['lavender@K', rr(11.5, 11.5, 18.75, 18.75, 1.5)],
    ['ink@K', rr(13.75, 13.75, 16.5, 16.5, 0.6)],
  ], icon)
  return finish(E, ['mint', 'butter', 'lavender'])
}

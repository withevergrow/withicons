// forge/hand/pastel/tram-front.mjs — the pastel tram seen head-on: a mint car with a tall rounded roof, one broad sky
// windscreen, butter headlights, a lavender buffer bar and a pantograph touching the overhead wire; the generated one
// read as a robot with feet.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const paint = (E, names) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shade' && e.hue !== 'paper') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { rr, seg2, bar, circle } = Prim
  const E = entriesOf([
    ['lavender.flat@K', seg2(2, 2, 22, 2, 1.1), bar([[9.75, 3], [12, 6.25], [14.25, 3]], 1.35), seg2(9.25, 3, 14.75, 3, 1.35)],
    ['mint@K', rr(4.75, 6, 19.25, 19.25, [4.5, 4.5, 2, 2])],
    ['sky.well@K', rr(6.75, 8.25, 17.25, 13.5, [3, 3, 1.25, 1.25])],
    ['butter.flat@K', circle(8.5, 16, 1.2), circle(15.5, 16, 1.2)],
    ['lavender.flat@K', rr(3.75, 18.25, 20.25, 20.5, 1.1)],
  ], icon)
  return paint(E, ['mint', 'sky', 'butter', 'lavender'])
}

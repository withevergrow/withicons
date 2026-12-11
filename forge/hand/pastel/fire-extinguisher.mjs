// forge/hand/pastel/fire-extinguisher.mjs — a fire extinguisher: a domed blush cylinder with a paper label band, a lavender valve with a lever handle on top, and a sky hose (A) arcing out to a lavender nozzle; the generated peach capsule with a thin loop was muddy.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const E = entriesOf([
    ['lavender.flat@K', P.seg2(12.75, 4.75, 7, 2.75, 1.9)],
    ['sky.flat@A', P.stroke('M13 6 H16 A3.25 3.25 0 0 1 19.25 9.25 V15.5', 2)],
    ['lavender.flat@A', P.poly([[18.25, 15], [20.25, 15], [21.5, 19.5], [17, 19.5]], 0.9)],
    ['lavender@K', P.rr(8.75, 4.25, 13.25, 8.5, 0.75)],
    ['blush@K', P.rr(6.25, 7.5, 15.75, 21.75, [4.75, 4.75, 2, 2])],
    ['paper.flat@K', P.rect(6.25, 12.5, 15.75, 16.75)],
    ['ink@K', P.pill(8.5, 14, 13.5, 15.25)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['blush', 'lavender', 'sky', 'paper']), glint: true })
}

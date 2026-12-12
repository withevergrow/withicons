// forge/hand/pastel/caravan.mjs — the pastel caravan: a mint box body with a rounded roof, a sky window, a peach door,
// one lavender wheel in its arch and a slim tow hitch at the front; the generated one read as a bag.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const paint = (E, names) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shade' && e.hue !== 'paper') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint: true }) }

export default function render(icon) {
  const { rr, seg2, circle, bar } = Prim
  const w = [8, 17.25]
  const E = entriesOf([
    ['lavender.flat@K', bar([[17.5, 15.5], [21.5, 16.5]], 1.5), circle(21.75, 16.5, 1.1)],
    ['mint@K', rr(1.75, 5, 18.25, 17.25, [4.5, 4.5, 1.75, 1.75])],
    ['sky.well@K', rr(4, 8, 9.75, 11.75, 1.25)],
    ['peach.flat@K', rr(12, 8.25, 15.75, 17.25, [1.25, 1.25, 0, 0])],
    ['ink', circle(14.75, 13, 0.55)],
    ['cut', circle(...w, 3.9)],
    ['lavender@K', circle(...w, 2.8)],
    ['paper.flat@K', circle(...w, 1.05)],
  ], icon)
  return paint(E, ['mint', 'sky', 'peach', 'lavender'])
}

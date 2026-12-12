// forge/hand/pastel/blinds.mjs — window blinds: a lavender headrail, four sky slats stacked with clear gaps under it, and a cord with a butter pull hanging at the side (A); the generated pink slats with a rail read as a notepad.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))

export default function render(icon) {
  const E = entriesOf([
    ['lavender.flat@A', P.rr(19.65, 4.5, 20.85, 16.5, 0.6)],
    ['butter.flat@A', P.drop(20.25, 18.75, 1.6, 20.25, 15.75)],
    ['sky@K', P.rr(3.25, 6.5, 17.75, 8.75, 0.9), P.rr(3.25, 10, 17.75, 12.25, 0.9), P.rr(3.25, 13.5, 17.75, 15.75, 0.9), P.rr(3.25, 17, 17.75, 19.25, 0.9)],
    ['lavender@K', P.pill(1.75, 2.75, 22.25, 5.25)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['sky', 'lavender', 'butter']), glint: true })
}

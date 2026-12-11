// forge/hand/pastel/dental-chair.mjs — the pastel dental chair: a reclined mint chair (headrest, backrest, seat and leg
// rest in one cushion) on a lavender pedestal and foot plate, with a lavender arm rising from the seat and reaching over
// to a butter dome lamp above the patient; the old one floated the lamp on a loose stalk and read as a lab stand.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const hue = (base, deep, ink) => ({ base, deep, ink, rim: mix(base, deep, 0.9), light: mix(base, '#FFFFFF', 0.62) })

export default function render(icon) {
  const { rr, seg2, unite, ehalf, bar } = Prim
  const chair = unite(
    seg2(4.5, 8.25, 8.5, 14.25, 4),
    seg2(8.5, 14.5, 15, 14.5, 4),
    seg2(15, 14.5, 19.75, 18.5, 3.5),
  )
  const head = seg2(3.75, 6.5, 4.75, 8.25, 4.25)
  const stand = unite(seg2(12, 15.5, 12, 19.75, 2.75), rr(7, 19.25, 17, 21.75, 1.25))
  const E = entriesOf([
    ['lavender.flat@A', bar([[14.75, 13.5], [14.75, 2.5], [10.75, 2.5]], 1.75)],
    ['lavender@K', stand],
    ['mint@K', chair],
    ['mint@K', head],
    ['butter@A', ehalf(10.75, 6.75, 3.5, 3.25, 'n')],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: deeper(['mint', 'lavender', 'butter']), roles: { mint: 'c1' }, glint: true })
}

// forge/hand/pastel/tractor.mjs — the pastel tractor in side view: a tall mint cab with a sky window well over a big lavender rear wheel, a long mint hood running to a small front wheel, a butter exhaust stack with a puff, wheels in clean moats.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries, swatch } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true, extra = {}) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: { ...deeper(names), ...extra }, glint }) }


export default function render(icon) {
  const { rr, poly, circle, seg2 } = Prim
  const E = entriesOf([
    ['butter.flat@K', seg2(17.25, 10, 17.25, 4.75, 1.9)],
    ['mint@K', poly([[3.25, 12.25], [4, 3], [12, 3], [13, 12.25]], [1.25, 1.5, 1.5, 1.25]), rr(10, 9.25, 21.5, 15.75, 2.25)],
    ['sky.well@K', rr(5.75, 4.75, 10.75, 8.75, 1.1)],
    ['cut', circle(7.75, 16, 6.4), circle(18.25, 18.5, 4.4)],
    ['lavender@K', circle(7.75, 16, 5.2), circle(18.25, 18.5, 3.2)],
    ['paper.well@K', circle(7.75, 16, 1.9), circle(18.25, 18.5, 1.1)],
    ['sky.flat@deco', circle(19.75, 2.25, 1.35)],
  ], icon)
  return finish(E, ['mint', 'lavender', 'butter', 'sky'])
}

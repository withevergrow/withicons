// forge/hand/pastel/tickets-plane.mjs — the pastel flight tickets: a lavender ticket offset behind a peach one, both with perforation notches, a dotted tear line and a crisp ink airliner (S) flying right on the front ticket.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries, swatch } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true, extra = {}) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: { ...deeper(names), ...extra }, glint }) }


export default function render(icon) {
  const { rr, circle, poly, cut, join, unite, flipY } = Prim
  const ticket = (x0, y0, x1, y1, px) => cut(rr(x0, y0, x1, y1, 2.25), circle(px, y0, 1.35), circle(px, y1, 1.35))
  const wing = poly([[6.75, 13.75], [9.75, 13.75], [7.25, 9], [6, 9]], [0.4, 0.5, 0.4, 0.4])
  const fin = poly([[3.75, 13.75], [5.5, 13.75], [4.25, 11.25], [3.5, 11.25]], [0.3, 0.4, 0.3, 0.3])
  const plane = unite(Kit.ellipse(8.25, 13.75, 4.75, 1.05), wing, flipY(wing, 13.75), fin, flipY(fin, 13.75))
  const dots = join(...[11.25, 13.75, 16.25].map(y => circle(15, y, 0.6)))
  const E = entriesOf([
    ['lavender@K', ticket(5.5, 3.5, 22, 15.75, 18.5)],
    ['cut', rr(0.8, 6.8, 19.7, 21.2, 3.2)],
    ['peach@K', ticket(2, 8, 18.5, 20.25, 15)],
    ['ink@K', dots],
    ['ink@S', plane],
  ], icon)
  return finish(E, ['peach', 'lavender'])
}

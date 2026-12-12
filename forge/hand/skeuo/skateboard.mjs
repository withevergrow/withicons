// skeuo / skateboard: a maple-orange gloss deck in profile with upturned nose and tail, grip tape on top, steel
// trucks and two small urethane wheels tucked under it. The generated thin bar on big discs read as goggles.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))
const rr = (x0, x1, y0, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}` +
  `H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`
const gap = (P, G, k) => F.exact(F.subtract(P, F.offset(F.copy(G), -k)), R)

const DECK = { c: '#F07A2A', ink: '#7A3208', f: 'gloss' }
const GRIP = { c: '#2E3138', ink: '#101114', f: 'rubber' }
const STEEL = { c: '#BFC7D0', ink: '#4E5864', f: 'metal' }
const WHEEL = { c: '#F6E7B8', ink: '#6E5A12', f: 'satin' }

export default function render() {
  const out = new Out()
  const deck = rod('M2.2 8.6C3 11.4 4.2 12.6 6.6 12.6H17.4C19.8 12.6 21 11.4 21.8 8.6', 2.6)
  const trucks = join(shape('M5.6 13.6H9.4L8.4 16.4H6.6Z'), shape('M14.6 13.6H18.4L17.4 16.4H15.6Z'))
  const wheels = join(dot(7.5, 17.8, 2.5), dot(16.5, 17.8, 2.5))
  const all = join(F.copy(deck), F.copy(trucks), F.copy(wheels))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, trucks, 'c3', STEEL, { thin: true })
  out.cls = 'wm-a'
  contact(out, wheels, trucks, 0.4, 0.3)
  piece(out, wheels, 'c2', WHEEL, { thin: true })
  out.fill(join(dot(7.5, 17.8, 0.75), dot(16.5, 17.8, 0.75)), v('ink', STEEL.ink), 0.7)
  out.cls = 'wm-k'
  contact(out, deck, trucks, 0.5, 0.35)
  piece(out, deck, 'c1', DECK, { thin: true })
  out.fill(F.subtract(F.offset(F.copy(deck), 0.2), F.move(F.copy(deck), 0, 0.9)), v('c4', GRIP.c), 0.85)
  return out.nodes
}

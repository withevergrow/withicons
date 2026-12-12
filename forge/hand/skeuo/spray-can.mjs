// skeuo / spray-can: a tall red gloss aerosol can with a cream label band, a clear domed cap with a black push
// nozzle, and a cloud of red paint droplets puffing from the nozzle. The generated short can read as a baby bottle.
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

const RED = { c: '#E0483A', ink: '#6E120B', f: 'gloss' }
const CREAM = { c: '#F3EEE1', ink: '#4F4638', f: 'card' }
const CAP = { c: '#D6DBE1', ink: '#3A424D', f: 'glass' }
const BLACK = { c: '#3A3E45', ink: '#121418', f: 'rubber' }
const DROPS = [[14.2, 4.3, 0.75], [16.4, 2.8, 0.8], [16.8, 5.4, 0.85], [19.2, 2.2, 0.7], [19.4, 4.6, 0.9], [18.8, 7, 0.7], [21.6, 3.6, 0.6], [21.6, 6, 0.65]]

export default function render() {
  const out = new Out()
  const can = shape(rr(4.6, 13.4, 9, 21.8, 1.6))
  const cap = shape('M5.2 9.4C5.2 6.6 6.8 5.4 9 5.4C11.2 5.4 12.8 6.6 12.8 9.4Z')
  const nozzle = shape(rr(7.6, 11.4, 2.8, 5.8, 0.7))
  const band = F.exact(F.intersect(F.copy(can), shape(rr(2, 22, 12.6, 18, 0.1))), R)
  const drops = join(...DROPS.map(([x, y, r]) => dot(x, y, r)))
  const all = join(F.copy(can), F.copy(cap), F.copy(nozzle))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, nozzle, 'c4', BLACK, { thin: true })
  out.fill(dot(11, 4.1, 0.45), v('shine', '#FFFFFF'), 0.6)
  contact(out, cap, nozzle, 0.4, 0.3)
  piece(out, cap, 'c3', CAP, { thin: true })
  contact(out, can, cap, 0.5, 0.35)
  piece(out, can, 'c1', RED)
  piece(out, band, 'c2', CREAM, { thin: true, noEdge: true })
  out.fill(rod('M6.6 15.3H11.4', 1.1), v('c1', RED.c), 0.85)
  out.cls = 'wm-s'
  piece(out, drops, 'c1', RED, { thin: true })
  return out.nodes
}

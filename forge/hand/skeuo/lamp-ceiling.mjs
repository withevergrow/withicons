// skeuo / lamp-ceiling: a pendant lamp hung from a steel ceiling plate: a short stem, a copper dome shade, and a
// glowing yellow bulb under it with three light rays. The generated wood dome on ball feet read as a mushroom.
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

const STEEL = { c: '#BFC7D0', ink: '#4E5864', f: 'metal' }
const SHADE = { c: '#2F8F6B', ink: '#0F3F2C', f: 'enamel' }
const BULB = { c: '#FFD23F', ink: '#8A6400', f: 'ceramic' }

export default function render() {
  const out = new Out()
  const plate = shape(rr(8, 16, 1.6, 3.4, 0.9))
  const stem = rod('M12 3.2V8.4', 1.5)
  const shade = shape('M3.6 14.8C3.6 10.4 7.2 7.4 12 7.4C16.8 7.4 20.4 10.4 20.4 14.8Z')
  const bulb = F.exact(F.subtract(dot(12, 15, 2.9), shape(rr(2, 22, 6, 14.8, 0.1))), R)
  const rays = join(rod('M12 19.8V21.8', 1.5), rod('M7.2 18.4L5.8 19.9', 1.5), rod('M16.8 18.4L18.2 19.9', 1.5))
  const all = join(F.copy(plate), F.copy(stem), F.copy(shade), F.copy(bulb))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, stem, 'c3', STEEL, { thin: true })
  piece(out, plate, 'c3', STEEL, { thin: true })
  out.cls = 'wm-a'
  out.fill(F.offset(dot(12, 15.6, 3.6), 0), v('accent', '#FFD23F'), 0.28)
  piece(out, bulb, 'accent', BULB, { thin: true })
  piece(out, rays, 'accent', BULB, { thin: true })
  out.cls = 'wm-k'
  contact(out, shade, stem, 0.4, 0.3)
  piece(out, shade, 'c1', SHADE)
  return out.nodes
}

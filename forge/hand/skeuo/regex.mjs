// skeuo / regex: a large blue enamel six-armed asterisk at the top right and a glossy dot sitting on the baseline at the
// bottom left (the .* of a pattern). The generated pair was tiny and floated in an empty canvas.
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

const BLUE = { c: '#3F5BC4', ink: '#1A2766', f: 'enamel' }

export default function render() {
  const out = new Out()
  const star = rod('M15 2.25V15.75M9.15 5.63L20.85 12.38M9.15 12.38L20.85 5.63', 3.2)
  const pt = dot(5.75, 18.4, 2.85)
  const all = join(F.copy(star), F.copy(pt))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, star, 'c1', BLUE)
  out.fill(dot(15, 9, 1.05), v('shine', '#FFFFFF'), 0.35)
  out.cls = 'wm-a'
  piece(out, pt, 'c1', BLUE)
  return out.nodes
}

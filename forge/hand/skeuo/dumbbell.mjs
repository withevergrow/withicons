// skeuo / dumbbell: a horizontal gym dumbbell: a slim knurled steel bar, and on each end a tall black iron plate with a
// smaller plate and a steel collar outside it, every piece lit on its own. The generated blob read as an H or a bone.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const IRON = { c: '#484B52', ink: '#121418', f: 'satin' }
const STEEL = { c: '#BFC7D0', ink: '#4E5864', f: 'metal' }
const rr = (x0, x1, y0, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}` +
  `H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  const out = new Out()
  const bar = rod('M5 12H19', 1.9)
  const big = [shape(rr(5.2, 8.8, 4.5, 19.5, 1.4)), shape(rr(15.2, 18.8, 4.5, 19.5, 1.4))]
  const small = [shape(rr(2.9, 5.6, 7.2, 16.8, 1.1)), shape(rr(18.4, 21.1, 7.2, 16.8, 1.1))]
  const caps = [shape(rr(1.2, 3.1, 10.3, 13.7, 0.7)), shape(rr(20.9, 22.8, 10.3, 13.7, 0.7))]
  const all = join(F.copy(bar), ...big.map(F.copy), ...small.map(F.copy), ...caps.map(F.copy))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = null
  piece(out, bar, 'c2', STEEL, { thin: true })
  // knurled grip: a few fine debossed rings on the bar
  for (const x of [10.6, 11.6, 12.4, 13.4]) out.fill(rod(`M${x} 11.35V12.65`, 0.28), v('ink', STEEL.ink), 0.45)
  for (const c of caps) piece(out, c, 'c3', STEEL, { thin: true })
  for (const s of small) { contact(out, s, all, 0.5, 0.3); piece(out, s, 'c1', IRON) }
  for (const b of big) { contact(out, b, all, 0.5, 0.3); piece(out, b, 'c1', IRON) }
  return out.nodes
}

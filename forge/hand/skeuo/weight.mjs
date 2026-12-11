// skeuo / weight: a cast-iron kettlebell: a wide thick arched handle whose ends meet the shoulders of a round,
// flat-footed bell. The generated red tile with a dial read as a lock or toaster.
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

const IRON = { c: '#484B52', ink: '#121418', f: 'satin' }

export default function render() {
  const out = new Out()
  const handle = rod('M6.1 11C4.9 6.2 7 2.75 12 2.75C17 2.75 19.1 6.2 17.9 11', 2.7)
  const bell = dot(12, 14.6, 7.1)
  F.halfPlane(bell, 0, 1, 21.25)
  const body = F.exact(bell, R)
  const all = join(F.copy(handle), F.copy(body))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, handle, 'c1', IRON, { thin: true })
  contact(out, body, handle, 0.5, 0.3)
  piece(out, body, 'c1', IRON)
  // the flat foot: a darker ring where the bell meets the floor
  out.fill(rod('M8.2 21H15.8', 0.5), v('ink', IRON.ink), 0.5)
  return out.nodes
}

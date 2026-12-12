// skeuo / stocking: a red satin Christmas stocking hanging from a loop: a fluffy white fur cuff with a scalloped edge,
// a leg and a foot turned left, and green heel and toe patches. The generated blue boot had no Christmas cue.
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

const RED = { c: '#D2312E', ink: '#6E0F18', f: 'satin' }
const FUR = { c: '#F7F5F2', ink: '#5A5650', f: 'cloud' }
const GREEN = { c: '#2E8B3A', ink: '#0F3D17', f: 'satin' }

export default function render() {
  const out = new Out()
  const body = shape('M8 6H16.5V14C16.5 17.1 15 19.1 12.6 20.3L10.2 21.4C8.1 22.3 5.7 21.6 4.8 19.7C3.9 17.8 4.7 15.8 6.6 14.8L8 14.1Z')
  const heel = dot(16.9, 17.6, 3.3); F.intersect(heel, body)
  const toe = dot(4.4, 19.9, 3.4); F.intersect(toe, body)
  const cuff = join(shape(rr(6.5, 18, 2.6, 7, 1.6)), ...[7.9, 10.4, 12.9, 15.4].map(x => dot(x + 0.6, 7.1, 1.3)))
  const loop = rod('M9.2 3C9.2 0.9 12 0.9 12 3', 0.8)
  const all = join(F.copy(body), F.copy(cuff), F.copy(loop))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, loop, 'c4', RED, { thin: true })
  piece(out, body, 'c1', RED)
  for (const p of [heel, toe]) piece(out, F.exact(p, R), 'c3', GREEN, { thin: true, noEdge: true })
  contact(out, cuff, body, 0.6, 0.3)
  piece(out, cuff, 'c2', FUR)
  return out.nodes
}

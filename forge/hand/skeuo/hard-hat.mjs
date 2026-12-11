// skeuo / hard-hat: a yellow gloss safety helmet seen from the front: a domed shell with a raised centre ridge and a
// wide flat brim. The generated blue dome with a handle read as a bell.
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

const YEL = { c: '#F6B90F', ink: '#7A5600', f: 'gloss' }

export default function render() {
  const out = new Out()
  const dome = shape('M3.75 16.5C3.75 10.2 7.4 5 12 5C16.6 5 20.25 10.2 20.25 16.5Z')
  const brim = shape(rr(1.25, 22.75, 15.4, 19.4, 1.6))
  // the ridge: a strip down the crown standing just proud of the shell
  const ridge = F.offset(F.copy(dome), -0.55)
  F.intersect(ridge, shape(rr(10.5, 13.5, 3, 16, 1.2)))
  const rid = F.exact(ridge, R)
  const all = join(F.copy(dome), F.copy(brim), F.copy(rid))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, dome, 'c1', YEL)
  out.cls = 'wm-a'
  contact(out, rid, dome, 0.55, 0.3)
  piece(out, rid, 'c1', YEL, { thin: true })
  out.cls = 'wm-k'
  contact(out, brim, dome, 0.6, 0.35)
  piece(out, brim, 'c1', YEL, { thin: true })
  return out.nodes
}

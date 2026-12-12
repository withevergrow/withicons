// skeuo / newspaper: a folded morning paper: a cream front sheet with a dark masthead bar, a blue picture block and
// printed text lines, and the rolled inner pages showing on the left. The generated card read as a notebook.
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

const PAPER = { c: '#F3EEE1', ink: '#4F4638', f: 'paper' }
const ROLL = { c: '#E2D9C5', ink: '#4F4638', f: 'paper' }
const INK = { c: '#363B45', ink: '#121418', f: 'satin' }
const PIC = { c: '#5E9ED8', ink: '#1F4F7A', f: 'satin' }

export default function render() {
  const out = new Out()
  const shadow = v('shadow', '#15110D'), shine = v('shine', '#FFFFFF')
  const roll = shape(rr(1.75, 8, 7.5, 21, 2.1))
  const sheet = shape(rr(5.75, 22.25, 3, 21, 1.5))
  const mast = shape(rr(8, 20, 5, 7.6, 0.6))
  const pic = shape(rr(8, 13.4, 9.5, 14.6, 0.6))
  const lines = [rod('M15.3 10.3H19.8', 1.15), rod('M15.3 13.4H19.8', 1.15), rod('M8.4 17H19.8', 1.15), rod('M8.4 19.3H16.5', 1.15)]
  const all = join(F.copy(roll), F.copy(sheet))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, roll, 'c2', ROLL)
  // the roll is a cylinder: a bright stripe down its lit side
  out.fill(rod('M3.4 10V18.8', 0.7), shine, 0.6)
  contact(out, sheet, roll, 0.7, 0.35)
  piece(out, sheet, 'c1', PAPER)
  out.cls = 'wm-a'
  piece(out, mast, 'c4', INK, { thin: true })
  piece(out, pic, 'c3', PIC)
  // a small sun and a hill in the picture
  const hill = shape('M8 14.6V13C9.4 11.6 10.6 11.2 13.4 12.6V14.6Z')
  F.intersect(hill, pic)
  out.fill(hill, v('tint', '#2F6FB0'), 0.75)
  out.fill(dot(11.6, 10.9, 0.65), v('accent', '#FFE08A'), 0.95)
  for (const l of lines) out.fill(l, v('ink', INK.c), 0.72)
  return out.nodes
}

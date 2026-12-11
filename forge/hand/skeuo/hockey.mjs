// skeuo / hockey: a thick wood hockey stick with a black grip knob, an angled blade wrapped in white tape, and a
// black rubber puck sitting apart on the ice. The generated thin orange L with a stuck-on puck read as a cane.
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

const WOOD = { c: '#C68A52', ink: '#6E3F18', f: 'satin' }
const TAPE = { c: '#F3EEE1', ink: '#4F4638', f: 'card' }
const BLACK = { c: '#3A3E45', ink: '#121418', f: 'rubber' }

export default function render() {
  const out = new Out()
  const shaft = rod('M17.6 2.4L8.8 17.4', 2.6)
  const knob = rod('M17.6 2.4L16.3 4.6', 2.9)
  const blade = shape('M7.2 16.6C6.1 18.6 6.4 21.2 8.9 21.2H14.9A1.3 1.3 0 0 0 16.2 19.9V19.7A1.3 1.3 0 0 0 14.9 18.4H10.4L10.9 17.5Z')
  const puck = shape(rr(17.6, 22.6, 17.6, 21.2, 1.4))
  const all = join(F.copy(shaft), F.copy(blade), F.copy(puck))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, shaft, 'c1', WOOD, { thin: true })
  piece(out, knob, 'c4', BLACK, { thin: true })
  contact(out, blade, shaft, 0.4, 0.3)
  piece(out, blade, 'c2', TAPE, { thin: true })
  // the tape wrap: fine diagonal seams across the blade
  const seams = F.field(R)
  for (const x of [9.6, 11.4, 13.2, 15]) F.union(seams, rod(`M${x} 18.2L${x - 0.9} 21.4`, 0.3))
  out.fill(F.intersect(seams, F.offset(F.copy(blade), 0.35)), v('ink', TAPE.ink), 0.4)
  out.cls = 'wm-a'
  piece(out, puck, 'c4', BLACK, { thin: true })
  out.fill(rod('M18.9 18.7H21.3', 0.4), v('shine', '#FFFFFF'), 0.35)
  return out.nodes
}

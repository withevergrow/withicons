// skeuo / cable-car: a gondola hanging from a steel cable that runs on a diagonal, via a grip trolley and a hanger
// arm: a red roof, a cream cabin with three glass windows and a red skirt. The generated pale box read as a speaker.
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

const RED = { c: '#D8392B', ink: '#6E120B', f: 'gloss' }
const CREAM = { c: '#F3EEE1', ink: '#4F4638', f: 'enamel' }
const GLASS = { c: '#9BD3F5', ink: '#2A6E9C', f: 'glass' }
const STEEL = { c: '#BFC7D0', ink: '#4E5864', f: 'metal' }
const GRAPH = { c: '#5B626D', ink: '#1A1D22', f: 'metal', band: 0.5 }

export default function render() {
  const out = new Out()
  const cable = rod('M1 6.4L23 1.6', 0.9)
  const grip = shape(rr(10, 14, 2.6, 5.2, 1))
  const arm = rod('M12 4.6V9.6', 1.4)
  const roof = shape('M5.4 12.2C5.4 10.4 6.6 9.2 8.4 9.2H15.6C17.4 9.2 18.6 10.4 18.6 12.2Z')
  const cabin = shape(rr(4.6, 19.4, 11.4, 21.4, 1.8))
  const skirt = F.intersect(F.copy(cabin), shape(rr(3, 21, 18.6, 23, 0.1)))
  const wins = [shape(rr(6.4, 9.6, 13, 17.2, 0.8)), shape(rr(10.4, 13.6, 13, 17.2, 0.8)), shape(rr(14.4, 17.6, 13, 17.2, 0.8))]
  const all = join(F.copy(cable), F.copy(grip), F.copy(arm), F.copy(roof), F.copy(cabin))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, cable, 'c4', GRAPH, { thin: true })
  piece(out, arm, 'c3', STEEL, { thin: true })
  contact(out, grip, cable, 0.4, 0.3)
  piece(out, grip, 'c4', GRAPH, { thin: true })
  piece(out, cabin, 'c2', CREAM)
  contact(out, skirt, cabin, 0.3, 0.2)
  piece(out, F.exact(skirt, R), 'c1', RED, { thin: true, noEdge: true })
  for (const w of wins) { contact(out, w, cabin, -0.4, 0.35); piece(out, w, 'tint', GLASS, { thin: true }) }
  contact(out, roof, cabin, 0.5, 0.35)
  piece(out, roof, 'c1', RED, { thin: true })
  return out.nodes
}

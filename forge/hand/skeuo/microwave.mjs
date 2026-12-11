// skeuo / microwave: a white enamel microwave oven: a dark glass door with a door handle on the left, and on the right
// a control strip with a green display, a steel dial and two push buttons, on two small feet. The generated drawing
// was a wooden box with a white window, read as a cabinet or an old TV.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const WHITE = { c: '#F4F5F7', ink: '#46505C', f: 'ceramic' }
const STEEL = { c: '#BFC7D0', ink: '#4E5864', f: 'metal' }
const DARK = { c: '#474C55', ink: '#15171A', f: 'rubber' }
const rr = (x0, x1, y0, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}` +
  `H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`

export default function render() {
  const out = new Out()
  const shadow = v('shadow', '#15110D'), shine = v('shine', '#FFFFFF')
  const body = shape(rr(1.5, 22.5, 4.5, 18.5, 2))
  const feet = join(rod('M5 18.6V20.2', 1.6), rod('M19 18.6V20.2', 1.6))
  const glass = shape(rr(3.3, 14.8, 6.4, 16.6, 1))
  const handle = rod('M15.9 7.6V15.4', 0.7)
  const lcd = shape(rr(17, 21, 6.4, 8.2, 0.4))
  const dial = dot(19, 11.3, 1.55)
  const buttons = join(shape(rr(17, 18.7, 14.3, 15.9, 0.4)), shape(rr(19.3, 21, 14.3, 15.9, 0.4)))
  const all = join(F.copy(body), F.copy(feet))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, feet, 'c2', DARK, { thin: true })
  piece(out, body, 'c1', WHITE)
  // the door glass: deep tinted glass, recessed, with a reflection and a lit bottom lip
  out.cls = 'wm-a'
  out.fill(glass, v('c2', '#2B2E35'), 1, { dp: 2, tol: 0.035 })
  const refl = F.copy(glass)
  F.halfPlane(refl, 1, 0.8, 9.5 + 0.8 * 6.4)
  out.fill(refl, shine, 0.14)
  out.fill(litBand(glass, 0.6), shadow, 0.5)
  out.fill(farBand(glass, 0.35), shine, 0.35)
  out.cls = 'wm-k'
  // handle, display, dial and buttons on the control strip
  out.fill(rod('M16.25 5.6V17.4', 0.35), v('ink', WHITE.ink), 0.3)
  contact(out, handle, body, 0.4, 0.35)
  piece(out, handle, 'c4', STEEL, { thin: true })
  out.fill(lcd, v('ink', '#16202A'), 1, { dp: 2, tol: 0.035 })
  out.fill(shape(rr(17.5, 20.5, 6.9, 7.7, 0.2)), v('c3', '#6FD08C'), 0.95)
  contact(out, dial, body, 0.5, 0.35)
  piece(out, dial, 'c4', STEEL, { noHot: true })
  out.fill(rod('M19 10.25V11.1', 0.45), v('ink', STEEL.ink), 0.8)
  contact(out, buttons, body, 0.35, 0.3)
  piece(out, buttons, 'c4', STEEL, { thin: true })
  return out.nodes
}

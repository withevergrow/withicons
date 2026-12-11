// skeuo / battery-charging: the battery-full body (graphite case, inlaid dark glass, steel terminal nub) with a raised
// yellow enamel bolt across the glass instead of the green cells. The generated drawing split the case in two halves.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const GRAPHITE = { c: '#5B626D', ink: '#1A1D22', f: 'metal', band: 0.5 }
const STEEL = { c: '#BFC7D0', ink: '#4E5864', f: 'metal' }
const YELLOW = { c: '#F7C531', ink: '#7A5A06', f: 'gloss' }
const CASE = 'M3.9 5.9H17.1A3 3 0 0 1 20.1 8.9V15.1A3 3 0 0 1 17.1 18.1H3.9A3 3 0 0 1 0.9 15.1V8.9A3 3 0 0 1 3.9 5.9Z'
const GLASS = 'M4 7.6H17A1.4 1.4 0 0 1 18.4 9V15A1.4 1.4 0 0 1 17 16.4H4A1.4 1.4 0 0 1 2.6 15V9A1.4 1.4 0 0 1 4 7.6Z'
const BOLT = 'M13.3 8.5L6.3 12.7H10.1L8.4 15.5L15.4 11.3H11.6Z'

export default function render() {
  const out = new Out()
  const body = shape(CASE)
  const nub = rod('M22 10.5V13.5', 2.2)
  const glass = shape(GLASS)
  const bolt = F.exact(F.strokes(parsePath(BOLT), 0.5, R, shape(BOLT)), R)
  out.cls = 'wm-shadow'
  castShadow(out, join(F.copy(body), F.copy(nub)), body)
  out.cls = 'wm-a'
  piece(out, nub, 'c4', STEEL)
  out.cls = 'wm-k'
  contact(out, body, nub, 0.7, 0.32)
  piece(out, body, 'c1', GRAPHITE)
  // inlaid glass: recessed (shadow under the top lip), a soft reflection, a lit bottom lip
  out.fill(glass, v('ink', '#1E2B3B'), 1, { dp: 2, tol: 0.035 })
  const refl = F.copy(glass)
  F.halfPlane(refl, 1, 0.8, 12.4 + 0.8 * 7.6)
  out.fill(refl, v('shine', '#FFFFFF'), 0.12)
  out.fill(litBand(glass, 0.55), v('shadow', '#15110D'), 0.45)
  out.fill(farBand(glass, 0.35), v('shine', '#FFFFFF'), 0.3)
  // the charging bolt, raised off the glass
  out.cls = 'wm-s'
  contact(out, bolt, glass, 0.5, 0.4)
  piece(out, bolt, 'c2', YELLOW, { noHot: true })
  return out.nodes
}

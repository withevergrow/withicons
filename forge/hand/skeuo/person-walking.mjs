// skeuo / person-walking: a teal lacquer figure mid-stride in chunky rounded tube limbs, a big round head, the
// far arm and leg a shade darker so the opposite arm and leg swing clearly. The generated stick figure was too thin.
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

const NEAR = { c: '#1EA39C', ink: '#0B4D49', f: 'gloss' }
const FAR = { c: '#17847E', ink: '#0B4D49', f: 'gloss' }
const W = 2.5

export default function render() {
  const out = new Out()
  const head = dot(13.4, 4.2, 2.5)
  const torso = rod('M12.6 9.2L11.4 13.8', 3.4)
  const farArm = rod('M12.4 9.6L14.8 12.2L16.8 13.6', W)
  const farLeg = rod('M11.4 14L9.4 17.4L6.6 20.2', W)
  const nearArm = rod('M12.2 9.6L9.8 12L8.4 14.4', W)
  const nearLeg = rod('M11.6 14L13.6 17.6L14.6 21.2H16.4', W)
  const all = join(F.copy(head), F.copy(torso), F.copy(farArm), F.copy(farLeg), F.copy(nearArm), F.copy(nearLeg))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, farArm, 'c2', FAR, { thin: true })
  piece(out, farLeg, 'c2', FAR, { thin: true })
  contact(out, torso, join(F.copy(farArm), F.copy(farLeg)), 0.5, 0.3)
  piece(out, torso, 'c1', NEAR, { thin: true })
  const body = join(F.copy(torso), F.copy(farArm), F.copy(farLeg))
  contact(out, nearLeg, body, 0.5, 0.3)
  piece(out, nearLeg, 'c1', NEAR, { thin: true })
  contact(out, nearArm, body, 0.5, 0.3)
  piece(out, nearArm, 'c1', NEAR, { thin: true })
  piece(out, head, 'c1', NEAR)
  return out.nodes
}

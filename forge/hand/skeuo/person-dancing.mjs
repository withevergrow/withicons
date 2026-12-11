// skeuo / person-dancing: a teal lacquer dancer in chunky rounded tube limbs: one arm flung up, the other out,
// one knee raised high, the far limbs a shade darker. The generated thin stick figure read as a scribble.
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
  const head = dot(10.2, 4.4, 2.5)
  const torso = rod('M11.4 9.4L11.8 14', 3.4)
  const upArm = rod('M12 9.6L15.6 8.2L18 4', W)
  const outArm = rod('M11 9.8L7.6 11.4L4.6 10.2', W)
  const standLeg = rod('M11.4 14.4L10.4 18L10 21.2H7.8', W)
  const kneeLeg = rod('M12.2 14.2L16.2 13.6L16.4 17.8', W)
  const all = join(F.copy(head), F.copy(torso), F.copy(upArm), F.copy(outArm), F.copy(standLeg), F.copy(kneeLeg))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, outArm, 'c2', FAR, { thin: true })
  piece(out, standLeg, 'c2', FAR, { thin: true })
  contact(out, torso, join(F.copy(outArm), F.copy(standLeg)), 0.5, 0.3)
  piece(out, torso, 'c1', NEAR, { thin: true })
  const body = join(F.copy(torso), F.copy(outArm), F.copy(standLeg))
  contact(out, kneeLeg, body, 0.5, 0.3)
  piece(out, kneeLeg, 'c1', NEAR, { thin: true })
  contact(out, upArm, body, 0.5, 0.3)
  piece(out, upArm, 'c1', NEAR, { thin: true })
  piece(out, head, 'c1', NEAR)
  return out.nodes
}

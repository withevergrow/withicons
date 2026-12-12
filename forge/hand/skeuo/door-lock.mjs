// skeuo / door-lock: a wood panel door in its frame with a brass knob, and a red gloss padlock badge on the lower
// right corner, cut clear of the door. The generated notched door read as a boot or a chair.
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

const FRAME = { c: '#8A5530', ink: '#4A2210', f: 'wood' }
const WOOD = { c: '#C68A52', ink: '#6E3F18', f: 'wood' }
const BRASS = { c: '#E7B33F', ink: '#7C5610', f: 'gold' }
const RED = { c: '#E0483A', ink: '#6E120B', f: 'gloss' }
const STEEL = { c: '#BFC7D0', ink: '#4E5864', f: 'metal' }

export default function render() {
  const out = new Out()
  const lockBody = shape(rr(13, 22, 14.6, 21.6, 1.6))
  const shackle = rod('M15 15V12.9A2.5 2.5 0 0 1 20 12.9V15', 1.6)
  const lock = join(F.copy(lockBody), F.copy(shackle))
  let frame = shape('M2.5 21.5V3.9A1.6 1.6 0 0 1 4.1 2.3H14.9A1.6 1.6 0 0 1 16.5 3.9V21.5ZM4.3 21.5H14.7V4.1H4.3Z')
  let door = shape(rr(4.6, 14.4, 4.4, 21.5, 0.4))
  const p1 = shape(rr(6.2, 12.8, 6, 11.2, 0.6))
  const p2 = shape(rr(6.2, 12.8, 13, 19.6, 0.6))
  frame = gap(frame, lock, 0.9)
  door = gap(door, lock, 0.9)
  const P2 = gap(p2, lock, 0.9)
  const knob = dot(12.3, 12.1, 0.95)
  const all = join(F.copy(frame), F.copy(door), F.copy(lock))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, frame, 'c2', FRAME, { thin: true })
  contact(out, door, frame, 0.5, 0.3)
  piece(out, door, 'c1', WOOD)
  // recessed panels: a shadow on the lit edge, a light lip on the far edge
  for (const p of [p1, P2]) {
    out.fill(litBand(p, 0.45), v('shadow', '#15110D'), 0.22)
    out.fill(farBand(p, 0.35), v('shine', '#FFFFFF'), 0.3)
  }
  contact(out, knob, door, 0.4, 0.35)
  piece(out, knob, 'c3', BRASS, { thin: true })
  out.cls = 'wm-a'
  piece(out, shackle, 'c3', STEEL, { thin: true })
  out.cls = 'wm-s'
  contact(out, lockBody, shackle, 0.4, 0.3)
  piece(out, lockBody, 'accent', RED)
  out.fill(join(dot(17.5, 17.4, 0.85), rod('M17.5 17.6V19.4', 0.7)), v('ink', RED.ink), 0.8)
  return out.nodes
}

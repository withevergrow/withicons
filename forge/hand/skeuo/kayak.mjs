// skeuo / kayak: a slim glossy red-orange kayak seen from above, laid on the diagonal, with a pointed bow and stern, a
// deck ridge, an oval cockpit with a raised rim, and a graphite double paddle across it whose yellow blades reach well
// clear of the hull on both sides. The generated hull and paddle blurred into one shape.
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const S = Math.SQRT1_2
// u along the hull (to the upper right), w across it (to the lower right), centre (12, 12)
const P = (u, w) => [12 + (u + w) * S, 12 + (w - u) * S]
const L = 12.2, HW = 3
const hullRing = () => {
  const top = [], bot = []
  for (let i = 0; i <= 48; i++) {
    const u = -L + 2 * L * i / 48, t = 1 - (u / L) ** 2, w = HW * Math.max(0, t) ** 0.85
    top.push(P(u, -w)); bot.push(P(u, w))
  }
  return [...top, ...bot.reverse()]
}
const ell = (cu, cw, ru, rw) => Array.from({ length: 40 }, (_, i) => { const a = i / 40 * 2 * Math.PI; return P(cu + ru * Math.cos(a), cw + rw * Math.sin(a)) })
const region = ring => F.exact(F.region([ring], R), R)
const tube = (pts, w) => F.exact(F.strokes([{ pts }], w, R), R)

const HULL = { c: '#EE5A32', ink: '#6E1E08', f: 'gloss' }
const RIM = { c: '#3B414C', ink: '#121418', f: 'gloss' }
const SHAFT = { c: '#5B626D', ink: '#1A1D22', f: 'metal', band: 0.5 }
const BLADE = { c: '#F7C531', ink: '#7A5A06', f: 'gloss' }

export default function render() {
  const out = new Out()
  const hull = region(hullRing())
  const rim = region(ell(-0.6, 0, 2.7, 1.75)), well = region(ell(-0.6, 0, 1.95, 1.05))
  const shaft = tube([P(-0.6, -7.2), P(-0.6, 7.2)], 0.85)
  const blades = F.union(region(ell(-0.6, -8.2, 1.25, 2.2)), region(ell(-0.6, 8.2, 1.25, 2.2)))
  const paddle = F.union(F.copy(shaft), blades)
  const all = F.union(F.copy(hull), paddle)
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, hull, 'c1', HULL)
  // the deck ridge, bow to cockpit and cockpit to stern
  out.fill(tube([P(-10.6, -0.05), P(-3.6, -0.05)], 0.3), v('shine', '#FFFFFF'), 0.55)
  out.fill(tube([P(2.4, -0.05), P(10.6, -0.05)], 0.3), v('shine', '#FFFFFF'), 0.55)
  contact(out, rim, hull, 0.45, 0.35)
  piece(out, rim, 'c2', RIM, { noHot: true })
  out.fill(well, v('ink', '#0E1014'), 0.9)
  out.fill(F.subtract(F.copy(well), F.move(F.copy(well), 0.25, 0.35)), v('shadow', '#15110D'), 0.5)
  // the paddle lies across the cockpit
  out.cls = 'wm-a'
  contact(out, paddle, F.union(F.copy(hull), rim), 0.55, 0.35)
  piece(out, shaft, 'c2', SHAFT, { thin: true })
  piece(out, blades, 'c3', BLADE)
  return out.nodes
}

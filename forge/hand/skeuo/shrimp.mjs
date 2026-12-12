// skeuo / shrimp: a glossy coral-orange shrimp curled in a C: a tapered body in five shell bands, a deeper tail fan at the
// lower end, a head with a pointed rostrum, a bead eye and two long antennae at the upper right, and legs under the belly.
// The generated drawing was a lime curl with stray dashes that read as a leaf.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))
const r2 = x => +x.toFixed(2)

const SHELL = { c: '#F2774A', ink: '#7A2A10', f: 'gloss' }
const FAN = { c: '#D9482A', ink: '#6E1A08', f: 'gloss' }
const FEELER = { c: '#C9452A', ink: '#5E1A08', f: 'satin' }
// the curl: centre, radius, from the head (angle a0) round the back to the tail (a1), body radius r0 -> r1
const CX = 11.2, CY = 12.4, RAD = 5.6
const at = a => [CX + RAD * Math.cos(a * Math.PI / 180), CY + RAD * Math.sin(a * Math.PI / 180)]
const A0 = -20, A1 = -248, RA = 3.05, RB = 1.55
const HEAD = 'M14.2 8.6C16.4 7.6 19.2 8.2 20.4 9.8L22.2 10.6L20.6 11.4C19.8 13.2 17.6 14.2 15.4 13.8C13.4 13.4 12.8 9.4 14.2 8.6Z'
const FANP = 'M8.6 16.2C10.6 15.8 12.8 16.2 14.6 17.4C14.8 19 14 20.6 12.6 21.6C11.8 20.8 11 20.6 10.1 20.8C9.6 19.8 8.8 19.2 7.8 19C7.8 18 8 16.8 8.6 16.2Z'
const LEGS = 'M18.2 13.6L18.1 16.1M16.8 14L16.4 16.4M15.4 14.3L14.9 16.3'
const FEELERS = 'M20.2 9.4C20.8 7 21.6 5 22.4 3.4M19.2 8.8C19.2 6.2 18.4 4.2 16.8 2.6'

export default function render() {
  const out = new Out()
  // body: discs swept along the curl, tapering toward the tail
  const body = F.field(R)
  const steps = 36
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, a = A0 + (A1 - A0) * t, [x, y] = at(a)
    F.strokes([{ pts: [[x, y]] }], 2 * (RA + (RB - RA) * t), R, body)
  }
  F.exact(body, R)
  const head = shape(HEAD), fan = shape(FANP)
  const feelers = rod(FEELERS, 0.6), legs = rod(LEGS, 0.75)
  const all = join(F.copy(body), F.copy(head), F.copy(fan), F.copy(feelers), F.copy(legs))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, feelers, 'c3', FEELER, { thin: true, noEdge: true })
  piece(out, legs, 'c3', FEELER, { thin: true })
  piece(out, fan, 'c3', FAN, { thin: true })
  // fan ribs
  out.fill(rod('M10.2 17.6L13.6 18.6M9.8 18.4L12.2 20.8', 0.32), v('shadow', '#15110D'), 0.3)
  contact(out, body, fan, 0.5, 0.35)
  piece(out, body, 'c1', SHELL)
  // the shell bands: a dark seam with a lit lip behind it, across the body
  const seams = []
  for (const a of [-75, -118, -160, -200, -236]) {
    const t = (a - A0) / (A1 - A0), rr = RA + (RB - RA) * t + 0.3
    const u = [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)]
    const p = at(a)
    seams.push(`M${r2(p[0] - u[0] * rr)} ${r2(p[1] - u[1] * rr)}L${r2(p[0] + u[0] * rr)} ${r2(p[1] + u[1] * rr)}`)
  }
  const seam = F.intersect(rod(seams.join(''), 0.42), F.offset(F.copy(body), 0.05))
  out.fill(seam, v('ink', SHELL.ink), 0.5)
  contact(out, head, body, 0.5, 0.35)
  piece(out, head, 'c1', SHELL)
  // eye: a dark glossy bead with a catch light
  out.fill(dot(17.4, 10.3, 0.9), v('ink', '#2A1006'), 1)
  out.fill(dot(17.1, 10, 0.3), v('shine', '#FFFFFF'), 0.95)
  return out.nodes
}

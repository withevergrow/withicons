// skeuo / ant: a glossy red ant in profile facing right: three separate rounded segments (a big abdomen, a small thorax,
// a round head) joined by thin waists, six thick dark legs with clearance, a bead eye and two elbowed antennae. The
// generated drawing was three thin green blobs that merged at 24px.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))
const ell = (cx, cy, rx, ry) => {
  const pts = Array.from({ length: 48 }, (_, i) => { const a = i / 48 * 2 * Math.PI; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] })
  return F.exact(F.region([pts], R), R)
}

const SHELL = { c: '#D2462E', ink: '#5E1408', f: 'gloss' }
const LIMB = { c: '#4A2418', ink: '#1A0A04', f: 'satin' }
const LEGS = 'M11.4 14.2L9.4 16.6L8.2 19.8M12.6 14.6L12.6 19.8M13.8 14.2L16 16.6L17.4 19.6'

export default function render() {
  const out = new Out()
  const abd = ell(6.1, 13.4, 3.9, 3.2)
  const tho = ell(12.6, 12.7, 2.1, 1.75)
  const head = ell(18, 11.2, 2.7, 2.45)
  const waist = rod('M9.6 13.1L11 12.8M14.4 12.4L15.8 11.9', 0.9)
  const legs = rod(LEGS, 1.05)
  const ant = rod('M18.6 8.9L19.2 5.8L21.8 4.6M17.2 9L16.6 6L18.4 3.8', 0.8)
  const all = join(F.copy(abd), F.copy(tho), F.copy(head), F.copy(legs), F.copy(ant), F.copy(waist))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, legs, 'c2', LIMB, { thin: true })
  piece(out, waist, 'c2', LIMB, { thin: true, noEdge: true })
  piece(out, abd, 'c1', SHELL)
  // the abdomen's plates
  out.fill(F.intersect(rod('M5.2 10.4C4.4 12.4 4.4 14.6 5.2 16.6M7.8 10.6C7.2 12.4 7.2 14.4 7.8 16.2', 0.36), F.offset(F.copy(abd), 0.3)), v('ink', SHELL.ink), 0.35)
  piece(out, tho, 'c1', SHELL)
  piece(out, head, 'c1', SHELL)
  out.fill(dot(19, 10.7, 0.8), v('ink', '#1A0804'), 1)
  out.fill(dot(18.75, 10.45, 0.27), v('shine', '#FFFFFF'), 0.95)
  out.fill(rod('M20.2 12.6L20.9 13.4', 0.4), v('ink', '#1A0804'), 0.6)
  out.cls = 'wm-a'
  contact(out, ant, head, 0.4, 0.3)
  piece(out, ant, 'c2', LIMB, { thin: true })
  return out.nodes
}

// skeuo / squirrel: a warm russet squirrel sitting up, facing left: a big S-curved plume of a tail standing clear behind
// it, a separate round head with a pointed ear and a bead eye, a cream belly, and both paws holding a glossy acorn. The
// generated drawing was one green mass with no head or legs.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const FUR = { c: '#C8682E', ink: '#5E2A0C', f: 'satin' }
const TAIL = { c: '#DA8540', ink: '#6E3410', f: 'satin' }
const BELLY = { c: '#F3DEC0', ink: '#7A6040', f: 'satin' }
const NUT = { c: '#A8692E', ink: '#4A2810', f: 'gloss' }
const CAP = { c: '#6E4424', ink: '#2E1A08', f: 'satin' }
const BODY = 'M7.6 12.2C10 11 13 12 14 14.8C14.9 17.4 14.2 19.9 11.6 20.4H6.8C5.7 20.4 5.3 19.5 5.9 18.7C6.4 18 6.1 16.9 5.9 15.9C5.6 14.4 6.3 12.9 7.6 12.2Z'
const HEAD = 'M4.2 9.7C4.2 7.4 6 5.8 8.3 5.8C10.4 5.8 11.7 7.2 11.5 9.1C11.3 11 9.8 12.2 7.8 12.2C6.6 12.2 5.5 11.7 4.6 10.9C4 10.5 3.7 10.1 4.2 9.7Z'
const EAR = 'M8.4 6.4L9.2 3.4C10.4 4 11 5.4 10.8 6.8Z'
const TAILP = 'M13.4 20.6C16.6 20.2 18.4 17.4 17.6 14.4C17 12 15.4 10.6 15.6 8C15.8 5.2 18.4 3.2 21 4C22.4 4.4 22.9 5.8 22.1 6.8C21.2 6 19.6 6 18.9 7.2C18.2 8.6 19.3 10.4 20.3 12.2C21.7 14.8 21.5 18.2 19.1 20.2C17.6 21.5 15 21.8 13.4 21.4Z'
const BELLYP = 'M7.4 14.4C8.5 13.8 9.8 14.4 10 16C10.2 17.8 9.6 19.4 8.2 19.9C7.1 19.4 6.7 17.8 6.8 16.4C6.8 15.5 6.9 14.8 7.4 14.4Z'

export default function render() {
  const out = new Out()
  const tail = shape(TAILP), body = shape(BODY), head = shape(HEAD), ear = shape(EAR), belly = shape(BELLYP)
  const nut = dot(5.1, 15.3, 1.35), cap = shape('M3.6 14.4C3.8 13.2 4.6 12.7 5.2 12.7C6 12.7 6.6 13.3 6.7 14.3C5.7 14.7 4.6 14.8 3.6 14.4Z')
  const paws = rod('M7.6 13.8L6 14.2M7.8 15.6L6.4 15.9', 1.15), foot = rod('M7.4 20.1L4.8 20.4', 1.3)
  const all = join(F.copy(tail), F.copy(body), F.copy(head), F.copy(ear), F.copy(nut), F.copy(cap), F.copy(foot))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  // the tail stands behind, with a pale curl at its tip
  piece(out, tail, 'c2', TAIL)
  out.fill(F.intersect(rod('M16.4 8.2C16.6 5.8 18.6 4.4 20.6 4.8', 0.7), F.offset(F.copy(tail), 0.3)), v('c4', BELLY.c), 0.6)
  contact(out, body, tail, 0.5, 0.35)
  piece(out, foot, 'c1', FUR, { thin: true })
  piece(out, body, 'c1', FUR)
  piece(out, belly, 'c4', BELLY, { noEdge: true, noHot: true })
  piece(out, ear, 'c1', FUR, { thin: true })
  contact(out, head, body, 0.5, 0.35)
  piece(out, head, 'c1', FUR)
  // face: a bead eye with a catch light, a dark nose
  out.fill(dot(7.3, 8.6, 0.82), v('ink', '#1E0E04'), 1)
  out.fill(dot(7.05, 8.35, 0.27), v('shine', '#FFFFFF'), 0.95)
  out.fill(dot(4.35, 9.9, 0.45), v('ink', '#1E0E04'), 0.9)
  // the acorn held in both paws
  piece(out, nut, 'c3', NUT, { thin: true })
  piece(out, cap, 'c3', CAP, { thin: true })
  contact(out, paws, nut, 0.4, 0.35)
  piece(out, paws, 'c1', FUR, { thin: true })
  return out.nodes
}

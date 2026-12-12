// skeuo / rat: a grey satin rat in profile facing right: a hunched back, a long pointed snout with a pink nose, a round
// pink-lined ear, a bead eye, whiskers, small feet and a long thin tail that curls up and away behind it. The generated
// drawing was a green dome that read as a hat.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const FUR = { c: '#8F8A96', ink: '#2E2A33', f: 'satin' }
const PINK = { c: '#F2A0AC', ink: '#7A2A3A', f: 'gloss' }
const BODY = 'M6.6 17.4C5.8 13.4 8.2 9.2 12.6 9C15.6 8.9 17.6 10.6 18.8 12.2L21.4 14.2C22 14.7 21.8 15.5 21.1 15.7L18 16.6C17.2 17.3 16.2 17.6 15.2 17.6H7.2C6.9 17.6 6.7 17.5 6.6 17.4Z'
const TAIL = 'M6.8 16.2C3.8 16 2.2 14 2.6 11.4C2.9 9.4 4.4 8.2 6 8.4'
const FEET = 'M8.8 17.4L8.4 19M15.4 17.4L16.2 19'

export default function render() {
  const out = new Out()
  const body = shape(BODY), tail = rod(TAIL, 0.95), feet = rod(FEET, 1.35)
  const ear = dot(14.6, 9.4, 2.2)
  const all = join(F.copy(body), F.copy(tail), F.copy(feet), F.copy(ear))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, tail, 'c3', PINK, { thin: true })
  piece(out, feet, 'c3', PINK, { thin: true })
  piece(out, body, 'c1', FUR)
  // the ear stands on the head: a contact shadow, the fur rim and its pink lining
  contact(out, ear, body, 0.5, 0.35)
  piece(out, ear, 'c1', FUR, { noHot: true })
  out.fill(dot(14.75, 9.6, 1.3), v('c3', PINK.c), 0.95)
  out.fill(dot(15, 9.85, 0.8), v('shadow', '#15110D'), 0.12)
  // face: bead eye with a catch light, the pink nose, whiskers
  out.fill(dot(18.1, 12.4, 0.78), v('ink', '#16121A'), 1)
  out.fill(dot(17.85, 12.15, 0.26), v('shine', '#FFFFFF'), 0.95)
  const nose = dot(21.5, 14.85, 0.8)
  piece(out, nose, 'c3', PINK, { thin: true })
  out.fill(rod('M19.8 15.4L22.6 16.6M19.6 15.8L21.8 17.6', 0.22), v('ink', '#16121A'), 0.5)
  return out.nodes
}

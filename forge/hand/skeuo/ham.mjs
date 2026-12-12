// skeuo / ham: a glossy pink-red ham leg on the diagonal: the plump cut end in a cream fat rim, a pale marbling swirl,
// and an ivory bone with a twin knuckle sticking out of the shank. The generated drawing was an orange fruit with a leaf.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const FAT = { c: '#F4DFC6', ink: '#8A6A4A', f: 'satin' }
const MEAT = { c: '#E0606E', ink: '#6E1A26', f: 'gloss' }
const BONE = { c: '#F7EEDF', ink: '#8A7458', f: 'ceramic' }
const LEG = 'M4.6 19.4C2 16.8 2.4 12 5.9 8.7C8.4 6.4 11.8 5.9 14.1 7.1L16.9 9.9C17.9 12.5 17.1 15.6 14.8 17.9C11.5 21.2 7.1 21.9 4.6 19.4Z'
const SWIRL = 'M6.6 16.4C5.6 14.2 6.6 11.6 9 10.4C10.8 9.6 12.8 10.2 13.2 11.8'

export default function render() {
  const out = new Out()
  const leg = shape(LEG)
  const meat = F.exact(F.offset(F.copy(leg), 1.1), R)
  const bone = join(rod('M14.4 9.6L18.2 5.8', 2), dot(18.3, 4.5, 1.35), dot(19.5, 5.7, 1.35))
  const all = join(F.copy(leg), F.copy(bone))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  // the bone, then the leg over its root
  out.cls = 'wm-a'
  piece(out, bone, 'c4', BONE, { noHot: true })
  out.cls = 'wm-k'
  contact(out, leg, bone, 0.4, 0.3)
  piece(out, leg, 'c2', FAT)
  // the meat sits a step inside the fat rim
  out.fill(F.subtract(F.offset(F.move(meat, -0.1, -0.3), -0.15), meat), v('shadow', '#15110D'), 0.16)
  piece(out, meat, 'c1', MEAT, { noEdge: true })
  out.fill(F.intersect(rod(SWIRL, 0.7), F.offset(F.copy(meat), 0.3)), v('c2', FAT.c), 0.8)
  return out.nodes
}

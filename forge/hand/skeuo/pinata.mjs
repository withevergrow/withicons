// skeuo / pinata: a party donkey pinata hanging from a rope: a blocky body in pink, yellow and teal paper bands with
// fringe cuts, a tall neck, a head with two upright ears and a bead eye, four short legs and a tassel tail. The generated
// drawing was a thin blue horse with a stick through it.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))
const box = (x0, y0, x1, y1) => F.exact(F.region([[[x0, y0], [x1, y0], [x1, y1], [x0, y1]]], R), R)

const PINK = { c: '#F2588C', ink: '#6E1438', f: 'satin' }
const YEL = { c: '#F9C933', ink: '#7A5A06', f: 'satin' }
const TEAL = { c: '#22B4A4', ink: '#08463F', f: 'satin' }
const ROPE = { c: '#D9B98A', ink: '#6E5030', f: 'satin' }
const TORSO = 'M5.6 9.8H14.6C15.5 9.8 16.2 10.5 16.2 11.4V14.6C16.2 15.5 15.5 16.2 14.6 16.2H5.6C4.7 16.2 4 15.5 4 14.6V11.4C4 10.5 4.7 9.8 5.6 9.8Z'
const NECK = 'M12.6 10.6L13.4 6.4H17L16.6 11.4Z'
const HEAD = 'M13.8 4.2H19.4C20.6 4.2 21.4 5 21.4 6.2V7.4C21.4 8.6 20.6 9.4 19.4 9.4H14.4C13.4 9.4 12.6 8.6 12.6 7.6V5.4C12.6 4.7 13.1 4.2 13.8 4.2Z'

export default function render() {
  const out = new Out()
  const torso = shape(TORSO), neck = shape(NECK), head = shape(HEAD)
  const ears = rod('M14.3 4.6L13.6 1.8M16.5 4.6L17 1.8', 1.45)
  const legs = rod('M5.6 15.6V19.6M8.3 15.6V19.6M11.9 15.6V19.6M14.6 15.6V19.6', 1.7)
  const tail = rod('M4.4 11.4L2.4 13.6', 1.1)
  const rope = rod('M9 1V9.9', 0.7)
  const body = join(F.copy(torso), F.copy(neck), F.copy(head))
  const all = join(F.copy(body), F.copy(ears), F.copy(legs), F.copy(tail), F.copy(rope))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-k'
  piece(out, rope, 'c4', ROPE, { thin: true })
  out.fill(dot(9, 1.1, 0.75), v('c4', ROPE.c), 1, { extra: { stroke: v('edge', 'currentColor'), 'stroke-width': 0.3, 'stroke-opacity': 0.42 } })
  piece(out, ears, 'c1', PINK, { thin: true })
  piece(out, legs, 'c3', TEAL, { thin: true })
  out.fill(F.intersect(box(4, 18.2, 16, 20.6), F.copy(legs)), v('c2', YEL.c), 1)
  piece(out, tail, 'c2', YEL, { thin: true })
  out.fill(dot(2.3, 13.8, 0.9), v('c1', PINK.c), 1)
  contact(out, torso, legs, 0.5, 0.35)
  piece(out, body, 'c1', PINK)
  // paper bands across the body and neck, a fringe cut along each band's lower edge
  const yel = F.intersect(box(3, 12, 17.5, 14.1), F.copy(body))
  const teal = F.intersect(box(3, 14.1, 17.5, 17), F.copy(body))
  const nb = F.intersect(box(12, 7.6, 17.5, 9.6), F.copy(neck))
  for (const [g, m, role] of [[yel, YEL, 'c2'], [teal, TEAL, 'c3'], [nb, YEL, 'c2']]) piece(out, g, role, m, { noEdge: true, noHot: true, noSpec: true })
  out.cls = 'wm-a'
  let fr = ''
  for (let x = 4.6; x < 16; x += 0.9) fr += `M${+x.toFixed(2)} 11.2V12.4M${+x.toFixed(2)} 13.3V14.5M${+(x + 0.45).toFixed(2)} 15.2V16`
  out.fill(F.intersect(rod(fr, 0.26), F.offset(F.copy(torso), 0.4)), v('shadow', '#15110D'), 0.28)
  out.cls = 'wm-k'
  // face: a bead eye with a catch light and a nostril
  out.fill(dot(17.8, 6.3, 0.75), v('ink', '#2A0E16'), 1)
  out.fill(dot(17.58, 6.08, 0.25), v('shine', '#FFFFFF'), 0.95)
  out.fill(dot(20.4, 7.6, 0.35), v('ink', '#2A0E16'), 0.6)
  return out.nodes
}

// skeuo / beef: a glossy raw steak seen from above: a red-brown rounded slab in a pale fat rim, a round ivory bone with
// its marrow, one fat streak through the meat and a wet highlight. The generated swirl read as a snail shell.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const FAT = { c: '#F3E1CC', ink: '#8A6A4A', f: 'satin' }
const MEAT = { c: '#B8362C', ink: '#5E1410', f: 'gloss' }
const BONE = { c: '#F7EEDF', ink: '#8A7458', f: 'ceramic' }
const CUT = 'M5.6 5.2C8.8 2.7 14.6 2.8 18 4.9C21.2 6.9 22.1 10.7 20.6 13.8C19.4 16.3 17 17.3 16.1 19.1C15.1 21 12.6 21.9 10 20.9C6.2 19.5 2.8 16.6 2.4 12.4C2.1 9.5 3.3 7 5.6 5.2Z'
const STREAK = 'M12.4 15.6C14.2 14.9 15.4 13.4 17.8 12.7'

export default function render() {
  const out = new Out()
  const fat = shape(CUT)
  const meat = F.exact(F.offset(F.copy(fat), 1.15), R)
  const bone = dot(8.6, 10.6, 2.35)
  const marrow = dot(8.75, 10.8, 0.85)
  out.cls = 'wm-shadow'
  castShadow(out, fat, fat)
  out.cls = 'wm-k'
  piece(out, fat, 'c2', FAT)
  // the meat sits a step below the fat rim
  out.fill(F.subtract(F.offset(F.move(meat, -0.1, -0.3), -0.15), meat), v('shadow', '#15110D'), 0.18)
  piece(out, meat, 'c1', MEAT, { noEdge: true })
  // a streak of marbling, then the bone with its marrow
  const streak = rod(STREAK, 0.7)
  out.fill(streak, v('c2', FAT.c), 0.85)
  contact(out, bone, meat, 0.5, 0.35)
  piece(out, bone, 'c2', BONE, { noHot: true })
  out.fill(marrow, v('c4', '#D8B88C'), 1, { dp: 2, tol: 0.035 })
  out.fill(litBand(marrow, 0.3), v('shadow', '#15110D'), 0.3)
  return out.nodes
}

// skeuo / wifi-low: the wifi fan at full size in blue lacquer, with only the dot and the first arc lit; the two outer
// arcs sit as dim, debossed ghost arcs. The generated drawing was a tiny grey dot and arc, a fraction of wifi's size.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const BLUE = { c: '#2F72E4', ink: '#0F2F6E', f: 'gloss' }
const W = 2.6
const ARC1 = 'M8.361 15.447A4.75 4.75 0 0 1 15.639 15.447'
const ARC2 = 'M5.297 12.876A8.75 8.75 0 0 1 18.703 12.876'
const ARC3 = 'M2.233 10.304A12.75 12.75 0 0 1 21.767 10.304'

export default function render() {
  const out = new Out()
  const lit = join(dot(12, 18.5, 2.175), rod(ARC1, W))
  const ghost = join(rod(ARC2, W), rod(ARC3, W))
  out.cls = 'wm-shadow'
  castShadow(out, lit, lit)
  // ghost arcs: the unlit signal, a pale inset channel with its shadow on the lit (upper) side
  out.cls = 'wm-deco'
  out.fill(ghost, v('c2', '#B7C4D6'), 0.6, { dp: 2, tol: 0.035, extra: { stroke: v('c2', '#8E9DB2'), 'stroke-width': 0.36, 'stroke-opacity': 0.7, 'stroke-linejoin': 'round' } })
  out.fill(litBand(ghost, 0.55), v('shadow', '#15110D'), 0.16)
  out.fill(farBand(ghost, 0.4), v('shine', '#FFFFFF'), 0.45)
  out.cls = 'wm-k'
  piece(out, lit, 'c1', BLUE)
  return out.nodes
}

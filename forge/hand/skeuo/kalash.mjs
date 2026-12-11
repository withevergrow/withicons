// skeuo / kalash: a polished copper pot with a round belly, a narrow neck and a rolled rim, tied with a red thread
// band, holding a brown coconut ringed by a fan of five pointed green mango leaves. The generated purple pot with grey
// spikes had no recognisable coconut or leaves.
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

const n = x => +x.toFixed(2)
const leafD = (x0, y0, x1, y1, hw) => {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, h = hw / 0.75
  const a = (t, s) => [n(x0 + dx * t + nx * h * s), n(y0 + dy * t + ny * h * s)].join(' ')
  return `M${x0} ${y0}C${a(0.3, 1)} ${a(0.75, 1)} ${x1} ${y1}C${a(0.75, -1)} ${a(0.3, -1)} ${x0} ${y0}Z`
}
const COPPER = { c: '#D07A43', ink: '#6E3412', f: 'gold' }
const COCO = { c: '#8D5524', ink: '#3A1E08', f: 'satin' }
const LEAF = { c: '#4CAF50', ink: '#1A4A1C', f: 'gloss' }
const THREAD = { c: '#D32F2F', ink: '#5A0A0A', f: 'satin' }
const BELLY = 'M9 12.4H15C18.4 13.2 19.8 15.4 19.6 17.6C19.4 20.2 16.6 21.6 12 21.6S4.6 20.2 4.4 17.6C4.2 15.4 5.6 13.2 9 12.4Z'
const NECK = 'M9.2 11.2H14.8L14.4 13.4H9.6Z'
const RIM = 'M8.2 9.8H15.8A0.8 0.8 0 0 1 15.8 11.4H8.2A0.8 0.8 0 0 1 8.2 9.8Z'
const LEAVES = [[10.6, 9.6, 2.4, 7.6], [11.2, 8.8, 5.4, 2.2], [12, 8.4, 12, 1.3], [12.8, 8.8, 18.6, 2.2], [13.4, 9.6, 21.6, 7.6]]

export default function render() {
  const out = new Out()
  const belly = shape(BELLY), neck = shape(NECK), rim = shape(RIM)
  const band = F.intersect(shape('M3 15.2H21V16.6H3Z'), F.copy(belly))
  const coco = shape('M12 3.6C14.4 3.6 15.6 5.4 15.6 7.4C15.6 9.2 14.2 10.4 12 10.4S8.4 9.2 8.4 7.4C8.4 5.4 9.6 3.6 12 3.6Z')
  const leaves = LEAVES.map(([x0, y0, x1, y1]) => shape(leafD(x0, y0, x1, y1, 1.45)))
  const pot = join(F.copy(belly), F.copy(neck), F.copy(rim))
  const all = join(F.copy(pot), F.copy(coco), ...leaves.map(F.copy))
  out.cls = 'wm-shadow'
  castShadow(out, all, all)
  out.cls = 'wm-a'
  for (const L of leaves) piece(out, L, 'c3', LEAF, { noHot: true })
  out.fill(F.intersect(join(...LEAVES.map(([x0, y0, x1, y1]) => rod(`M${n(x0 + (x1 - x0) * 0.25)} ${n(y0 + (y1 - y0) * 0.25)}L${n(x0 + (x1 - x0) * 0.85)} ${n(y0 + (y1 - y0) * 0.85)}`, 0.3))), join(...leaves.map(F.copy))), v('ink', LEAF.ink), 0.45)
  out.cls = 'wm-k'
  contact(out, coco, join(...leaves.map(F.copy)), 0.5, 0.35)
  piece(out, coco, 'c2', COCO, { noHot: true })
  // coconut husk fibres
  out.fill(F.intersect(rod('M10.4 5.4Q10 7.4 10.8 9.4M12.6 4.6Q13.4 6.8 13 9.6', 0.3), F.copy(coco)), v('ink', COCO.ink), 0.4)
  piece(out, neck, 'c1', COPPER, { thin: true })
  contact(out, belly, neck, 0.4, 0.3)
  piece(out, belly, 'c1', COPPER)
  piece(out, band, 'c4', THREAD, { thin: true })
  contact(out, rim, coco, 0.5, 0.35)
  piece(out, rim, 'c1', COPPER, { thin: true })
  return out.nodes
}

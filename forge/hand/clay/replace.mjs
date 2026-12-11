// forge/hand/clay/replace.mjs — a clay replace: an old violet tile at the upper left and a new pink candy tile at the lower
// right, joined by one plump orange arrow that arcs from the first over and down onto the second. The generated
// replace was an arrow loop and blobs over a bubbly cluster of cells; two clear squares and one swap arrow read at once.
// Same model and light as the generator (_clay-core.mjs).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, ellD } from '../../styles/_clay-core.mjs'
import { K } from '../../styles/_clay-model.mjs'

// a skeleton in the shape the clay model expects: each part has a centreline d (stroked as a clay tube) and an
// optional exact fill f; closed cutouts become pits / dents, open ones pressed creases
function skeleton(name, parts, cuts = []) {
  const paths = parts.filter(p => p.d).map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.f).map(p => { const subs = parsePath(p.f); return { d: p.f, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
// only the fallbacks change: every colour stays a role variable, so palettes still recolour it
function recolor(n, MAP) {
  if (!Array.isArray(n)) return n
  const [tag, a, kids] = n, b = {}
  for (const k in a) b[k] = typeof a[k] === 'string' ? a[k].replace(/var\(--with-clay-(\w+), #[0-9A-Fa-f]+\)/g, (m, r) => MAP[r] ? `var(--with-clay-${r}, ${MAP[r]})` : m) : a[k]
  return kids ? [tag, b, kids.map(c => recolor(c, MAP))] : [tag, b]
}
const r2 = n => Math.round(n * 100) / 100
// skeleton point -> drawing point (the clay model's scale about the centre and lift)
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
const poly = pts => 'M' + pts.map(p => p.map(r2).join(' ')).join('L') + 'Z'
const ring = (cx, cy, rx, ry = rx, n = 40, rot = 0) => Array.from({ length: n }, (_, i) => { const t = i / n * 2 * Math.PI, c = Math.cos(rot), s = Math.sin(rot), x = rx * Math.cos(t), y = ry * Math.sin(t); return [cx + x * c - y * s, cy + x * s + y * c] })
const shrink = (pts, k) => { const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length; return pts.map(([x, y]) => [cx + (x - cx) * k, cy + (y - cy) * k]) }

const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`
const OLD = rr(2.6, 2.6, 10.6, 10.6, 1.8)
const NEW = rr(13.4, 13.4, 21.4, 21.4, 1.8)
// the arrow: from the old tile's right side, arcing over to drop onto the new one; a fat head pointing down
const SHAFT = 'M12.8 6.4H14.2C16.2 6.4 17.4 7.6 17.4 9.6'
const HEAD_P = [[13.7, 9.5], [21.1, 9.5], [17.4, 13.4]]
const HEAD = poly(HEAD_P)

export default function render(icon) {
  const name = (icon && icon.name) || 'replace'
  return build(skeleton(name, [
    { d: poly(ring(6.6, 6.6, 0.5, 0.5, 12)), f: OLD, plate: 'K' },
    { d: SHAFT, plate: 'A' },
    { d: poly(ring(17.4, 10.7, 0.2, 0.2, 8)), f: HEAD, plate: 'A' },
    { d: poly(ring(17.4, 17.4, 0.5, 0.5, 12)), f: NEW, plate: 'S' },
  ]))
}
void ellD; void tf; void recolor; void shrink

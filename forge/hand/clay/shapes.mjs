// forge/hand/clay/shapes.mjs — three clay shapes set in a balanced triangle: a pink candy triangle on top, a violet rounded
// square at the lower left and an orange ball at the lower right, all the same size and evenly spaced. The generated
// shapes were crowded with uneven overlaps; here each toy stands clear in its own colour. Same model and light as the
// generator (_clay-core.mjs).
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
const SQUARE = rr(2.6, 12.6, 10.6, 20.6, 1.7)
const BALL = ring(17.3, 16.6, 4.1, 4.1, 40)
// the triangle with rounded corners
const TRI = (() => {
  const P = [[12, 1.7], [17.2, 10.6], [6.8, 10.6]], r = 1.3, out = []
  for (let i = 0; i < 3; i++) {
    const a = P[(i + 2) % 3], b = P[i], c = P[(i + 1) % 3]
    const u = [a[0] - b[0], a[1] - b[1]], v = [c[0] - b[0], c[1] - b[1]], lu = Math.hypot(...u), lv = Math.hypot(...v)
    const ang = Math.acos((u[0] * v[0] + u[1] * v[1]) / lu / lv), k = r / Math.tan(ang / 2)
    const p0 = [b[0] + u[0] / lu * k, b[1] + u[1] / lu * k], p1 = [b[0] + v[0] / lv * k, b[1] + v[1] / lv * k]
    for (let j = 0; j <= 6; j++) { const t = j / 6, q = [(1 - t) ** 2 * p0[0] + 2 * t * (1 - t) * b[0] + t * t * p1[0], (1 - t) ** 2 * p0[1] + 2 * t * (1 - t) * b[1] + t * t * p1[1]]; out.push(q) }
  }
  return out
})()

export default function render(icon) {
  const name = (icon && icon.name) || 'shapes'
  return build(skeleton(name, [
    { d: poly(ring(6.6, 16.6, 0.5, 0.5, 12)), f: SQUARE, plate: 'K' },
    { d: poly(shrink(BALL, 0.5)), f: poly(BALL), plate: 'A' },
    { d: poly(ring(12, 7.6, 0.2, 0.2, 8)), f: poly(TRI), plate: 'S' },
  ]))
}
void ellD; void tf; void recolor

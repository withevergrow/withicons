// forge/hand/clay/lasso.mjs — a clay lasso: a wide rope loop in caramel rope clay, closed by a chunky knot at its lower left,
// with the free rope trailing down in an S-curve to its loose end, twisted strands pressed in along it. The generated
// lasso was a purple ring with an orange pointer tip, so it read as a cursor on a ring; one rope colour, the knot and
// the twist marks say rope. Same model and light as the generator (_clay-core.mjs); the twist marks are laid on.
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

// caramel rope (body), a deeper knot (secondary)
const COLORS = { c1: '#D99A5B', tint: '#FBE6CF', shadow: '#4A230C', c2: '#B86E36' }
// the loop: a wide oval tilted a little, its ends meeting at the knot
const LOOP = ring(12.6, 7.2, 8, 4.3, 64, -0.12)
const KNOT = [6.5, 11.8]
// the trailing rope: from the knot down to a tapered end at the lower right
const TRAIL = 'M6.5 11.8C6 14.2 6.9 15.8 9.2 16.2C11.6 16.6 13.6 16.4 14.6 18C15.3 19.2 15.6 20.4 16.6 21'
const KNOT_D = poly(ring(KNOT[0], KNOT[1], 2.4, 1.95, 24, 0.6))

export default function render(icon) {
  const name = (icon && icon.name) || 'lasso'
  const nodes = build(skeleton(name, [
    { d: poly(LOOP), plate: 'K' },
    { d: TRAIL, plate: 'K' },
    { d: poly(ring(KNOT[0], KNOT[1], 1.3, 0.95, 16, 0.6)), f: KNOT_D, plate: 'A' },
  ]))
  if (!nodes) return nodes
  // twist marks: short diagonal strokes across the rope at even steps
  const marks = []
  const tw = (pts, closed, step, skip) => {
    let acc = 0
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], L = Math.hypot(x1 - x0, y1 - y0)
      acc += L
      if (acc < step) continue
      acc = 0
      if (skip([x1, y1])) continue
      const tx = (x1 - x0) / L, ty = (y1 - y0) / L, nx = -ty, ny = tx
      const a = [x1 + nx * 0.85 - tx * 0.45, y1 + ny * 0.85 - ty * 0.45], b = [x1 - nx * 0.85 + tx * 0.45, y1 - ny * 0.85 + ty * 0.45]
      marks.push(`M${tf(...a).join(' ')}L${tf(...b).join(' ')}`)
    }
  }
  const nearKnot = p => Math.hypot(p[0] - KNOT[0], p[1] - KNOT[1]) < 2.4
  tw([...ring(12.6, 7.2, 8, 4.3, 120, -0.12), ring(12.6, 7.2, 8, 4.3, 120, -0.12)[0]], true, 1.55, nearKnot)
  tw(parsePath(TRAIL)[0].pts, false, 1.55, p => nearKnot(p) || p[0] > 16)
  const d = marks.join('')
  const first = nodes.findIndex(n => n[1] && n[1].class === 'wm-a')
  const at = first < 0 ? nodes.length : first
  nodes.splice(at, 0,
    ['path', { d, stroke: 'var(--with-clay-shadow, #4A230C)', 'stroke-opacity': 0.26, 'stroke-width': 0.38, 'stroke-linecap': 'round', class: 'wm-k' }])
  // the knot's wraps: two dark bands round it
  const w = [[-1.1, -0.85], [0.3, 0.95]].map(([u, v]) => [[KNOT[0] + u - 0.35, KNOT[1] - 1.3 + v * 0.1], [KNOT[0] + u + 0.45, KNOT[1] + 1.3 + v * 0.1]])
  nodes.push(['path', { d: w.map(([a, b]) => `M${tf(...a).join(' ')}L${tf(...b).join(' ')}`).join(''), stroke: 'var(--with-clay-shadow, #4A230C)', 'stroke-opacity': 0.35, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-a' }])
  return nodes.map(n => recolor(n, COLORS))
}
void ellD

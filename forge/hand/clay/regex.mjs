// forge/hand/clay/regex.mjs — a clay regex mark: a big bold six-armed asterisk in violet clay at the upper right, with a
// plump orange dot at the lower left (the ".*" of a pattern). The generated mark was a small asterisk and a stray dot,
// tiny and off-weight beside its siblings; this one fills the grid. Same model and light (_clay-core.mjs).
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

// the asterisk: three capsule bars through (14, 9.5), each 13.8 long and 3.4 thick
const AX = 14, AY = 9.5, HL = 6.9, HW = 1.7
const bar = a => {
  const c = Math.cos(a), s = Math.sin(a), P = ([u, v]) => [AX + u * c - v * s, AY + u * s + v * c], pts = []
  for (let i = 0; i <= 12; i++) { const t = -Math.PI / 2 + i / 12 * Math.PI; pts.push(P([HL - HW + HW * Math.cos(t), HW * Math.sin(t)])) }
  for (let i = 0; i <= 12; i++) { const t = Math.PI / 2 + i / 12 * Math.PI; pts.push(P([-HL + HW + HW * Math.cos(t), HW * Math.sin(t)])) }
  return pts
}
const BARS = [90, 30, 150].map(d => bar(d * Math.PI / 180))
const DOT = ring(5.8, 18.2, 2.5, 2.5, 32)

export default function render(icon) {
  const name = (icon && icon.name) || 'regex'
  return build(skeleton(name, [
    ...BARS.map(b => ({ d: poly(ring(AX, AY, 0.3, 0.3, 10)), f: poly(b), plate: 'K' })),
    { d: poly(shrink(DOT, 0.4)), f: poly(DOT), plate: 'A' },
  ]))
}
void ellD; void tf; void recolor

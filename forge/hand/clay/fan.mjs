// forge/hand/clay/fan.mjs — a clay desk fan: a violet guard ring on a short neck and a pill-shaped foot, with three plump orange
// blades round a pink candy hub inside the ring. The generated fan filled the guard with a dotted disc, so it read as a
// lamp or a webcam; the open ring and the blades say fan. Same model and light as the generator (_clay-core.mjs).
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

// the blades spin about the hub; skeleton (12, 10.9) lands next to the motion origin (12, 10.5)
const CX = 12, CY = 10.9, RG = 7.9
// a blade: a plump oval leaning round the hub, its centre swung a little ahead of its root
function blade(a) {
  const c = [CX + 3.7 * Math.cos(a), CY + 3.7 * Math.sin(a)]
  return ring(c[0], c[1], 2.9, 2.2, 32, a + 0.3)
}
const BLADES = [-90, 30, 150].map(d => blade(d * Math.PI / 180))
const GUARD = poly(ring(CX, CY, RG, RG, 56))
const NECK = `M${CX} ${CY + RG + 0.6}V20.4`
const FOOT = poly([[8.2, 20.3], [15.8, 20.3], [16.7, 21.2], [15.8, 22.1], [8.2, 22.1], [7.3, 21.2]])
const FOOT_C = 'M9.2 21.2H14.8'
const HUB = poly(ring(CX, CY, 0.35, 0.35, 16))

export default function render(icon) {
  const name = (icon && icon.name) || 'fan'
  const nodes = build(skeleton(name, [
    { d: GUARD, plate: 'K' },
    { d: NECK, plate: 'K' },
    { d: FOOT_C, f: FOOT, plate: 'K' },
    ...BLADES.map(b => ({ d: poly(shrink(b, 0.45)), f: poly(b), plate: 'A' })),
    { d: HUB, f: HUB, plate: 'S' },
  ]))
  return nodes
}
void ellD; void tf; void recolor

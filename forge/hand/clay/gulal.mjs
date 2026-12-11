// forge/hand/clay/gulal.mjs — a clay bowl of gulal: a round brass bowl with a rolled rim, heaped high with a smooth magenta
// powder mound, and puffs of pink powder (little three-ball clouds) drifting up from it. The generated gulal was a pink
// bowl with purple blobs and a yellow heap, so it read as a fruit bowl; one bright powder colour heaped above the rim
// and the dust clouds say colour powder. Same model and light as the generator (_clay-core.mjs).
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

// brass bowl (body), magenta powder (secondary), pink dust (candy)
const COLORS = { c1: '#FFC53D', tint: '#FFE38A', shadow: '#6A1041', c2: '#FF3D9A', c3: '#FF8CC6' }
// the bowl: a deep round bowl with a flat top edge and a small foot
const BOWL = 'M3 13.2H21C21 17.6 17.4 20.6 12 20.6C6.6 20.6 3 17.6 3 13.2Z'
const BOWL_C = poly(ring(12, 16.4, 3, 1, 16))
// the rim: a rolled lip across the top
const RIM = 'M3.9 13.6H20.1'
// the powder mound, rising well above the rim and tucked behind it
const MOUND = 'M3.7 14C5.6 12.6 8 8.9 10.1 6.9Q12 5.1 13.9 6.9C16 8.9 18.4 12.6 20.3 14Z'
const MOUND_C = poly(shrink([[4.8, 13.4], [10.3, 7.6], [12, 6.5], [13.7, 7.6], [19.2, 13.4]], 0.55))
// puffs: little clouds of three balls
const puff = (x, y, k) => [ring(x - 0.9 * k, y + 0.25 * k, 0.85 * k, 0.85 * k, 16), ring(x, y - 0.35 * k, 1.05 * k, 1.05 * k, 16), ring(x + 0.95 * k, y + 0.25 * k, 0.8 * k, 0.8 * k, 16)]
const PUFFS = [puff(5.4, 6.2, 1), puff(17.9, 4.6, 1.15), [ring(11.4, 3, 0.75, 0.75, 14)]]

export default function render(icon) {
  const name = (icon && icon.name) || 'gulal'
  const nodes = build(skeleton(name, [
    { d: BOWL_C, f: BOWL, plate: 'K' },
    { d: RIM, plate: 'K' },
    { d: MOUND_C, f: MOUND, plate: 'A' },
    ...PUFFS.map(p => ({ d: p.map(r => poly(shrink(r, 0.2))).join(''), f: p.map(poly).join(''), plate: 'S' })),
  ]))
  return nodes && nodes.map(n => recolor(n, COLORS))
}
void ellD; void tf

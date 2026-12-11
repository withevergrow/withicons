// forge/hand/clay/puzzle-piece.mjs — a clay jigsaw piece: a square tile with one round knob on top, one on the right and a
// round socket bitten out of the left side, every bump drawn crisp so it keeps its necks at 16px. The generated piece
// was a soft violet blob whose knobs and notch melted into a cloud-hand. Same model and light (_clay-core.mjs).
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

// the tile (x 4..17, y 6.5..19.5) with corner radius 1.6; knobs r 2.35 on 1.55-wide necks; shifted to sit centred and scaled up a touch
const DX = -0.55, DY = 1.15, SC = 1.13
const X = x => r2((x + DX - 12) * SC + 12), Y = y => r2((y + DY - 12) * SC + 12), R = r => r2(r * SC)
const s = (x, y) => `${X(x)} ${Y(y)}`
const PIECE = [
  `M${s(4, 8.1)}A${R(1.6)} ${R(1.6)} 0 0 1 ${s(5.6, 6.5)}`,
  `H${X(9.7)}A${R(2.35)} ${R(2.35)} 0 1 1 ${s(12.3, 6.5)}`,
  `H${X(15.4)}A${R(1.6)} ${R(1.6)} 0 0 1 ${s(17, 8.1)}`,
  `V${Y(11.7)}A${R(2.35)} ${R(2.35)} 0 1 1 ${s(17, 14.3)}`,
  `V${Y(17.9)}A${R(1.6)} ${R(1.6)} 0 0 1 ${s(15.4, 19.5)}`,
  `H${X(5.6)}A${R(1.6)} ${R(1.6)} 0 0 1 ${s(4, 17.9)}`,
  `V${Y(14.3)}A${R(2.35)} ${R(2.35)} 0 1 0 ${s(4, 11.7)}Z`,
].join('')

export default function render(icon) {
  const name = (icon && icon.name) || 'puzzle-piece'
  return build(skeleton(name, [
    { d: poly(ring(X(11.2), Y(13), 0.6, 0.6, 12)), f: PIECE, plate: 'K' },
  ]))
}
void ellD; void tf; void recolor; void shrink

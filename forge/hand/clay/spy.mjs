// forge/hand/clay/spy.mjs — a clay spy: a caramel fedora with a pinched crown, a wide brim curling up at both ends and a dark
// band, worn over a pair of round dark glossy sunglasses joined by a clear bridge. The generated spy was a lumpy purple
// hat blob over orange glasses; the fedora silhouette and the dark lenses say incognito. Same model and light as the
// generator (_clay-core.mjs); the lens glints are laid on.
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

// caramel felt hat (body), near-black band and glasses (secondary)
const COLORS = { c1: '#C98C5A', tint: '#EBC9A4', shadow: '#40200E', c2: '#33293F', c3: '#5A4C70' }
// the crown: a tapered dome with a pinch dent on top
const CROWN = 'M6.6 10.4L7.6 5.4C7.9 4 8.9 3.3 10.2 3.6L12 4.3L13.8 3.6C15.1 3.3 16.1 4 16.4 5.4L17.4 10.4Z'
// the brim: a wide flat ellipse, its ends turned up
const BRIM = 'M2.2 10C3 9.6 4 9.8 5.2 10.2H18.8C20 9.8 21 9.6 21.8 10C22.2 11.4 20.4 12.6 17.6 12.8H6.4C3.6 12.6 1.8 11.4 2.2 10Z'
// the band: round the foot of the crown
const BAND = 'M7.08 8H16.92L17.4 10.4H6.6Z'
const LENS = [[7.1, 17.2], [16.9, 17.2]], LR = 3.2
const BRIDGE = [[9.9, 16.3], [12, 14.6], [14.1, 16.3]]

export default function render(icon) {
  const name = (icon && icon.name) || 'spy'
  const nodes = build(skeleton(name, [
    { d: poly(ring(12, 7.2, 1.5, 1, 12)), f: CROWN, plate: 'K' },
    { d: 'M5.4 11.2H18.6', f: BRIM, plate: 'K' },
    { d: poly(ring(12, 9.2, 4, 0.05, 24)), f: BAND, plate: 'A' },
    ...LENS.map(([x, y]) => ({ d: poly(ring(x, y, LR * 0.55, LR * 0.55, 20)), f: poly(ring(x, y, LR, LR, 40)), plate: 'A' })),
  ]))
  if (!nodes) return nodes
  // the bridge: a slim dark arch between the lenses, under them
  const [b0, b1, b2] = BRIDGE.map(p => tf(...p)), bd = `M${b0.join(' ')}Q${b1.join(' ')} ${b2.join(' ')}`
  const at = nodes.findIndex(n => n[0] !== 'defs' && n[1] && n[1].class === 'wm-a')
  nodes.splice(at < 0 ? nodes.length : at, 0,
    ['path', { d: bd, stroke: 'var(--with-clay-c2, #33293F)', 'stroke-width': 1.05, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: bd, stroke: 'var(--with-clay-shine, #FFFFFF)', 'stroke-opacity': 0.3, 'stroke-width': 0.3, 'stroke-linecap': 'round', class: 'wm-shine' }])
  // a glint across each lens
  for (const [x, y] of LENS) {
    const a = tf(x - 1.9, y - 0.4), b = tf(x - 0.6, y - 1.9)
    nodes.push(['path', { d: `M${a.join(' ')}Q${tf(x - 1.6, y - 1.6).join(' ')} ${b.join(' ')}`, stroke: 'var(--with-clay-shine, #FFFFFF)', 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }])
  }
  return nodes.map(n => recolor(n, COLORS))
}
void ellD; void shrink

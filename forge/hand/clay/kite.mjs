// forge/hand/clay/kite.mjs — a clay kite: a plump red diamond with its cross spar pressed in as creases and two opposite
// panels painted gold, flying a thin wavy tail with two gold bow-ties. The generated kite let a yellow cross dominate the
// diamond and cramped the tail, so it read as a gem; the two-tone panels, the spar creases and the bowed tail say kite.
// Same model and light as the generator (_clay-core.mjs); the panels and the tail string are laid on.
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

const COLORS = { tint: '#FF8C9A', c3: '#FFC53D' }
// the diamond: top, right, bottom, left; the cross spar meets at (12, 7.9)
const T = [12, 1.5], R = [18.9, 7.9], B = [12, 16.6], L = [5.1, 7.9], C = [12, 7.9]
const DIAMOND = poly([T, R, B, L])
const SPARS = [`M${T[0]} ${T[1] + 1.3}V${B[1] - 1.5}`, `M${L[0] + 1.3} ${L[1]}H${R[0] - 1.3}`]
// tail: a wavy string from the bottom tip, two bow-ties tied on it
const TAIL = [[12, 16.9], [11, 17.6], [10.6, 18.6], [11.4, 19.5], [12.6, 20.1], [13.2, 21], [12.8, 22.1]]
const bow = (x, y, a) => {
  // a bow-tie: two lobes pinched at a knot
  const c = Math.cos(a), s = Math.sin(a), P = ([u, v]) => [x + u * c - v * s, y + u * s + v * c]
  return [[-1.9, -1.05], [-0.35, -0.35], [0.35, -0.35], [1.9, -1.05], [2.05, 0], [1.9, 1.05], [0.35, 0.35], [-0.35, 0.35], [-1.9, 1.05], [-2.05, 0]].map(P)
}
const BOWS = [bow(10.8, 18.7, 0.3), bow(13.1, 21.2, -0.25)]

export default function render(icon) {
  const name = (icon && icon.name) || 'kite'
  const nodes = build(skeleton(name, [
    { d: poly(shrink([T, R, B, L], 0.4)), f: DIAMOND, plate: 'K' },
  ], SPARS))
  if (!nodes) return nodes
  // the kite flies: its ground shadow falls below the tail, not at the diamond's foot
  const drop = (d, dy) => { const m = /^M(-?[\d.]+) (-?[\d.]+)A(-?[\d.]+) (-?[\d.]+) 0 1 0 (-?[\d.]+)/.exec(d); return m ? ellD((+m[1] + +m[5]) / 2, +m[2] + dy, +m[3], +m[4]) : d }
  const sh = nodes.filter(n => n[1] && n[1].class === 'wm-shadow')
  const m0 = sh.length && /M(-?[\d.]+) (-?[\d.]+)/.exec(sh[0][1].d)
  const dy = m0 ? r2(22.3 - +m0[2]) : 0
  for (const n of sh) n[1] = { ...n[1], d: drop(n[1].d, dy) }
  for (const n of nodes) if (n[0] === 'defs') for (const g of n[2]) if (g[1].cy !== undefined && sh.some(x => x[1].fill === `url(#${g[1].id})`)) g[1] = { ...g[1], cy: r2(g[1].cy + dy) }
  // two opposite panels in gold, laid on the clay face under its highlights
  const inset = (P, k) => P.map(([x, y]) => [C[0] + (x - C[0]) * k, C[1] + (y - C[1]) * k])
  const pan = [inset([T, C, L].map(p => p), 1), inset([B, C, R], 1)].map(P => {
    const q = P.map(([x, y]) => [x + (C[0] - x) * 0.0, y])
    return poly(q.map(p => tf(...p)))
  }).join('')
  let at = -1
  nodes.forEach((n, i) => { if (n[0] !== 'defs' && n[1].class === 'wm-k' && /url\(#wg-clay-[\w-]+-2\)/.test(n[1].fill || '')) at = i })
  if (at < 0) at = nodes.findIndex(n => n[1] && n[1].class === 'wm-k') + 1
  nodes.splice(at + 1, 0, ['path', { d: pan, fill: 'var(--with-clay-c2, #FFCB45)', 'fill-opacity': 0.92, class: 'wm-k' }])
  // the string, under the bows
  const sd = 'M' + TAIL.map(p => tf(...p).join(' ')).join('L')
  nodes.push(['path', { d: sd, stroke: 'var(--with-clay-shadow, #6A0F2E)', 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-s' }])
  // the bows: small candy bow-ties, a soft shade under each, a darker knot and a glint
  for (const b of BOWS) {
    const P = b.map(p => tf(...p)), k = tf(...b[0].map((_, i) => (b[1][i] + b[7][i]) / 2))
    const kn = tf(...[0, 1].map(i => (b[2][i] + b[7][i]) / 2))
    nodes.push(['path', { d: poly(P.map(([x, y]) => [x + 0.12, y + 0.22])), fill: 'var(--with-clay-shadow, #6A0F2E)', 'fill-opacity': 0.3, class: 'wm-s' }])
    nodes.push(['path', { d: poly(P), fill: 'var(--with-clay-c3, #FFC53D)', stroke: 'var(--with-clay-c2, #FF8A4C)', 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-s' }])
    nodes.push(['path', { d: ellD(kn[0], kn[1], 0.5, 0.5), fill: 'var(--with-clay-c2, #FF8A4C)', class: 'wm-s' }])
    nodes.push(['path', { d: ellD(k[0] - 0.05, k[1] - 0.15, 0.32, 0.18, -30), fill: 'var(--with-clay-shine, #FFFFFF)', 'fill-opacity': 0.85, class: 'wm-shine' }])
  }
  return nodes.map(n => recolor(n, COLORS))
}
void ellD

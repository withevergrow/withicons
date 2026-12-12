// forge/hand/clay/rakhi.mjs — a clay rakhi: a round red flower ornament of eight plump petals with a gold centre disc and a
// teal candy jewel, tied on a red thread that runs out to both sides in two strands, each ending in a gold bead. The
// generated rakhi was a busy diagonal blob with stray beads; the centred ornament on a level thread reads as the
// bracelet at 24px. Same model and light as the generator (_clay-core.mjs); the threads are laid on.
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

// red petals (body), gold centre and beads (secondary), a teal jewel (candy)
const COLORS = { c2: '#FFC53D', c3: '#2CCDB6' }
const CX = 12, CY = 11.6
// the flower: a scalloped disc of eight petals
const FLOWER = Array.from({ length: 96 }, (_, i) => { const t = i / 96 * 2 * Math.PI, r = 5.1 + 1.2 * Math.abs(Math.cos(4 * t)); return [CX + r * Math.cos(t), CY + r * Math.sin(t)] })
const DISC = ring(CX, CY, 3.2, 3.2, 32)
const JEWEL = ring(CX, CY, 0.4, 0.4, 12)
// the threads: two strands each side, drooping a little, a bead at each end
const BEADS = [[1.9, 13.4], [22.1, 13.4]]
const strands = side => {
  const x0 = CX + side * 5.2, x1 = BEADS[side < 0 ? 0 : 1][0]
  return [-0.45, 0.45].map(o => `M${tf(x0, CY + o).join(' ')}Q${tf((x0 + x1) / 2, CY + 1.6 + o * 1.4).join(' ')} ${tf(x1 - side * 0.6, 13.4 + o * 0.6).join(' ')}`).join('')
}

export default function render(icon) {
  const name = (icon && icon.name) || 'rakhi'
  const nodes = build(skeleton(name, [
    { d: poly(shrink(FLOWER, 0.5)), f: poly(FLOWER), plate: 'K' },
    { d: poly(shrink(DISC, 0.75)), f: poly(DISC), plate: 'A' },
    { d: poly(JEWEL), f: poly(JEWEL), plate: 'S' },
  ]))
  if (!nodes) return nodes
  // petal veins: a short crease from the centre disc out into each petal
  const veins = Array.from({ length: 8 }, (_, i) => { const t = i / 8 * 2 * Math.PI; return `M${tf(CX + 3.9 * Math.cos(t), CY + 3.9 * Math.sin(t)).join(' ')}L${tf(CX + 5.5 * Math.cos(t), CY + 5.5 * Math.sin(t)).join(' ')}` }).join('')
  const th = strands(-1) + strands(1)
  const at = nodes.findIndex(n => n[0] !== 'defs' && n[1] && n[1].class !== 'wm-shadow')
  nodes.splice(at, 0,
    ['path', { d: th, stroke: 'var(--with-clay-shadow, #6A0F2E)', 'stroke-opacity': 0.35, 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: th, stroke: 'var(--with-clay-c1, #FF5B6E)', 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }])
  // the beads: small gold balls with a shaded underside and a glint
  for (const [x, y] of BEADS) {
    const [bx, by] = tf(x, y), r = 1.1
    nodes.push(['path', { d: ellD(bx + 0.1, by + 0.18, r, r), fill: 'var(--with-clay-shadow, #6A0F2E)', 'fill-opacity': 0.3, class: 'wm-k' }])
    nodes.push(['path', { d: ellD(bx, by, r, r), fill: 'var(--with-clay-c2, #FFC53D)', class: 'wm-k' }])
    nodes.push(['path', { d: `M${r2(bx - r * 0.7)} ${r2(by + r * 0.45)}A${r} ${r} 0 0 0 ${r2(bx + r * 0.95)} ${r2(by - r * 0.3)}A${r * 1.25} ${r * 1.25} 0 0 1 ${r2(bx - r * 0.7)} ${r2(by + r * 0.45)}Z`, fill: 'var(--with-clay-shadow, #6A0F2E)', 'fill-opacity': 0.28, class: 'wm-k' }])
    nodes.push(['path', { d: ellD(bx - 0.35, by - 0.4, 0.34, 0.22, -40), fill: 'var(--with-clay-shine, #FFFFFF)', 'fill-opacity': 0.9, class: 'wm-shine' }])
  }
  const disc = nodes.findIndex(n => n[1] && n[1].class === 'wm-a')
  nodes.splice(disc < 0 ? nodes.length : disc, 0, ['path', { d: veins, stroke: 'var(--with-clay-shadow, #6A0F2E)', 'stroke-opacity': 0.3, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-k' }])
  return nodes.map(n => recolor(n, COLORS))
}
void ellD

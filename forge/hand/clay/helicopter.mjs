// forge/hand/clay/helicopter.mjs — a clay helicopter in side view: a round violet cabin with a dark glossy bubble window at
// the front (left), a slim tail boom running out right to an upright fin with an orange tail-rotor hub, a long orange
// main rotor on a short mast above, and orange skids below. The generated helicopter piled body, rotor and tail into
// one cluttered lump; here each part has room. Same model and light as the generator (_clay-core.mjs).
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

// cabin: a plump egg, nose to the left
const CAB = ring(9, 11.9, 5.6, 4.3, 48)
// tail boom: tapering from the cabin's back to the fin
const BOOM = [[13, 10.3], [20, 10.4], [20.6, 10.9], [20, 11.8], [13, 13.3]]
// the fin: an upright rounded blade at the boom's end
const FIN = [[18.7, 11.4], [19.3, 6.4], [20.2, 5.8], [21.2, 6.3], [21.4, 11.6], [20.5, 12.2]]
// window: a big glossy bubble pane at the front of the cabin, laid on as dark glass
const WIN = [[4.7, 11.6], [5.1, 9.9], [6.3, 8.7], [7.9, 8.3], [9.6, 8.3], [9.6, 11.9], [5, 11.9]]
// main rotor and mast, skids and struts (A tubes)
const ROTOR = 'M2.6 3.4H18.6'
const MAST = 'M10 3.8V7.6'
const SKID = 'M3.4 20.6H14.6Q15.8 20.6 16.2 19.6'
const STRUTS = 'M6.6 16.6V20.2M11.8 16.6V20.2'
// tail rotor: an orange hub knob on the fin
const TAIL = ring(20.3, 10.6, 0.9, 0.9, 20)

export default function render(icon) {
  const name = (icon && icon.name) || 'helicopter'
  const nodes = build(skeleton(name, [
    { d: poly(shrink(CAB, 0.45)), f: poly(CAB), plate: 'K' },
    { d: 'M14 11.5H19', f: poly(BOOM), plate: 'K' },
    { d: 'M20.2 7.6V10.6', f: poly(FIN), plate: 'K' },
    { d: ROTOR, plate: 'A' },
    { d: MAST, plate: 'A' },
    { d: SKID + STRUTS, plate: 'A' },
    { d: poly(shrink(TAIL, 0.3)), f: poly(TAIL), plate: 'A' },
  ]))
  if (!nodes) return nodes
  const g = WIN.map(p => tf(...p)), hl = [tf(5.9, 10.2), tf(6.6, 9.3), tf(7.6, 8.9)]
  nodes.push(['path', { d: poly(g), fill: 'var(--with-clay-ink, #2A1D5C)', 'fill-opacity': 0.88, stroke: 'var(--with-clay-shadow, #24166B)', 'stroke-opacity': 0.35, 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-k' }])
  nodes.push(['path', { d: 'M' + hl.map(p => p.join(' ')).join('L'), stroke: 'var(--with-clay-shine, #FFFFFF)', 'stroke-opacity': 0.75, 'stroke-width': 0.55, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-shine' }])
  return nodes
}
void ellD; void tf; void recolor

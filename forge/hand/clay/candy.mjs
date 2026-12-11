// forge/hand/clay/candy.mjs: a wrapped clay sweet: a round pink candy ball with white swirl stripes, and two golden
// twisted wrapper ends fanning out left and right, mirror-symmetric (the generated candy was a clumsy diagonal twist).
// Same model and light as the generator (_clay-core.mjs); the stripes are laid on the ball through the model's transform.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'
import { K } from '../../styles/_clay-model.mjs'

// a skeleton in the shape the clay model expects: parts [{ d, plate, fill }], closed cutouts become pits / dents / creases
function skeleton(name, parts, cuts = []) {
  const paths = parts.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.fill).map(p => { const subs = p.set ? [] : parsePath(p.d); return { d: p.d, subs, set: p.set || setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
// natural clay colours for this object: only the fallbacks change, every colour stays a role variable
function recolor(n, MAP) {
  if (!Array.isArray(n)) return n
  const [tag, a, kids] = n, b = {}
  for (const k in a) b[k] = typeof a[k] === 'string' ? a[k].replace(/var\(--with-clay-(\w+), #[0-9A-Fa-f]+\)/g, (m, r) => MAP[r] ? `var(--with-clay-${r}, ${MAP[r]})` : m) : a[k]
  return kids ? [tag, b, kids.map(c => recolor(c, MAP))] : [tag, b]
}
const r2 = n => Math.round(n * 100) / 100
// skeleton point -> drawing point (the clay model's scale about the centre and lift)
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
const circ = (x, y, r) => `M${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}Z`

const SWEET = { c1: '#FF6FAE', tint: '#FFE0EE', shadow: '#6A1041', c2: '#FFD24A', c3: '#F2A12E' }
const FAN_L = 'M7.4 10.6L4.2 7.4C3.4 6.6 2 7 1.9 8.2C1.7 10.8 1.7 13.2 1.9 15.8C2 17 3.4 17.4 4.2 16.6L7.4 13.4Z'
const FAN_R = 'M16.6 10.6L19.8 7.4C20.6 6.6 22 7 22.1 8.2C22.3 10.8 22.3 13.2 22.1 15.8C22 17 20.6 17.4 19.8 16.6L16.6 13.4Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'candy'
  const nodes = build(skeleton(name, [
    { d: circ(12, 12, 5.6), plate: 'K', fill: true },
    { d: FAN_L, plate: 'A', fill: true },
    { d: FAN_R, plate: 'A', fill: true },
  ]))
  // swirl stripes: three white bands curving across the ball
  const P = (x, y) => tf(x, y).join(' ')
  let at = -1
  nodes.forEach((n, i) => { if (n[0] !== 'defs' && n[1].class === 'wm-k') at = i })
  nodes.splice(at + 1, 0, ...[
    `M${P(8.4, 8.6)}Q${P(11, 11.4)} ${P(10.2, 16.8)}`,
    `M${P(11.6, 6.6)}Q${P(14.4, 10.6)} ${P(13.2, 17.4)}`,
    `M${P(14.8, 7.4)}Q${P(17.2, 10.6)} ${P(16.4, 15.4)}`,
  ].map(d => ['path', { d, stroke: 'var(--with-clay-tint, #FFE0EE)', 'stroke-width': 1.1, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, fill: 'none', class: 'wm-k' }]))
  // pleats twisted into the wrapper ends
  for (const d of ['M4.6 9.4L3.4 10.4M4.6 14.6L3.4 13.6', 'M19.4 9.4L20.6 10.4M19.4 14.6L20.6 13.6']) {
    const dd = d.replace(/(\d+\.?\d*) (\d+\.?\d*)/g, (m, x, y) => tf(+x, +y).join(' ')).replace(/L/g, 'L')
    nodes.push(['path', { d: dd, stroke: 'var(--with-clay-c3, #F2A12E)', 'stroke-width': 0.7, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }])
  }
  return nodes.map(n => recolor(n, SWEET))
}

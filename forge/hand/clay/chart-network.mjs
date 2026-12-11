// forge/hand/clay/chart-network.mjs — a clay network chart: a violet L axis and four round orange clay nodes joined by
// thin links. The generated chart drew the links as tubes as fat as the nodes, so everything melted into one purple
// tangle; here the links are slim rods laid behind the nodes, so each node stays a bead and each link reads.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'
import { colorsFor } from '../../styles/_clay-color.mjs'
import { K } from '../../styles/_clay-model.mjs'

function skeleton(name, parts, cuts = []) {
  const paths = parts.filter(p => p.d).map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.f).map(p => { const subs = parsePath(p.f); return { d: p.f, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]

const AXIS = 'M3.5 3V18.5A2 2 0 0 0 5.5 20.5H21'
const NODES = [[8.5, 15.5], [11.5, 8], [16, 13.5], [19.5, 5.5]]
const LINKS = [[0, 1], [1, 2], [0, 2], [2, 3]]

export default function render(icon) {
  const name = (icon && icon.name) || 'chart-network'
  const sk = skeleton(name, [
    { d: AXIS, plate: 'K' },
    ...NODES.map(([x, y]) => ({ d: disc(x, y, 0.8), f: disc(x, y, 0.8), plate: 'A' })),
  ])
  const nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor(sk)
  // links: slim lit rods slotted in under the nodes (just after the ground shadow)
  const rods = []
  const rnd = { fill: 'none', 'stroke-linecap': 'round', class: 'wm-a' }
  for (const [a, b] of LINKS) {
    const [x0, y0] = tf(...NODES[a]), [x1, y1] = tf(...NODES[b])
    rods.push(['path', { d: `M${r2(x0 + 0.08)} ${r2(y0 + 0.3)}L${r2(x1 + 0.08)} ${r2(y1 + 0.3)}`, stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': 1.05, ...rnd }])
    rods.push(['path', { d: `M${x0} ${y0}L${x1} ${y1}`, stroke: col('c1'), 'stroke-width': 1.05, ...rnd }])
    rods.push(['path', { d: `M${r2(x0 - 0.12)} ${r2(y0 - 0.2)}L${r2(x1 - 0.12)} ${r2(y1 - 0.2)}`, stroke: col('shine'), 'stroke-opacity': 0.45, 'stroke-width': 0.3, ...rnd, class: 'wm-shine' }])
  }
  let at = nodes.findIndex(n => n[1] && n[1].class && n[1].class !== 'wm-shadow' && n[0] !== 'defs')
  if (at < 0) at = nodes.length
  nodes.splice(at, 0, ...rods)
  return nodes
}

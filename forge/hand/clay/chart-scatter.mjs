// forge/hand/clay/chart-scatter.mjs — a clay scatter plot: a bold violet L axis and six orange clay beads of two sizes
// spread across the plot in a loose rising cloud. The generated plot bunched five small beads in the top corner on a
// faint orange axis and went dull at 24px; here the axis carries the chart and the beads fill the field.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'

function skeleton(name, parts, cuts = []) {
  const paths = parts.filter(p => p.d).map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.f).map(p => { const subs = parsePath(p.f); return { d: p.f, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
const disc = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`

const AXIS = 'M3.5 3V18.5A2 2 0 0 0 5.5 20.5H21'
// beads: [x, y, core radius] (the A tube adds 1.15 all round)
const BEADS = [[8.75, 14.5, 1], [14, 9.75, 1], [19, 4.75, 1], [8.25, 7.75, 0.15], [14.75, 16, 0.15], [19.25, 12.25, 0.15]]

export default function render(icon) {
  const name = (icon && icon.name) || 'chart-scatter'
  return build(skeleton(name, [
    { d: AXIS, plate: 'K' },
    ...BEADS.map(([x, y, r]) => ({ d: disc(x, y, r), f: disc(x, y, r), plate: 'A' })),
  ]))
}

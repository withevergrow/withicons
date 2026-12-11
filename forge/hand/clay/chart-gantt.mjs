// forge/hand/clay/chart-gantt.mjs — a clay Gantt chart: a violet time axis down the left and three plump orange task
// pills stepping down and to the right, each starting where the last one is under way, with clear air between rows.
// The generated chart stacked three square cushions flush on a spine, so it read as a pile of pillows rather than a
// timeline. Same model and light as the generator (_clay-core.mjs); the bars are the A plate (they slide on hover).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'

function skeleton(name, parts, cuts = []) {
  const paths = parts.filter(p => p.d).map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.f).map(p => { const subs = parsePath(p.f); return { d: p.f, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}

// the time axis: a left rule with a short foot
const AXIS = 'M3.5 2.5V19.5A1.5 1.5 0 0 0 5 21H7'
// task pills (centrelines; the A tube gives them their height)
const BARS = [[6.75, 11.75, 5], [10.75, 15.75, 11], [14.75, 20, 17]]
const pill = ([x0, x1, y]) => `M${x0} ${y - 0.45}H${x1}A0.45 0.45 0 0 1 ${x1} ${y + 0.45}H${x0}A0.45 0.45 0 0 1 ${x0} ${y - 0.45}Z`

export default function render(icon) {
  const name = (icon && icon.name) || 'chart-gantt'
  return build(skeleton(name, [
    { d: AXIS, plate: 'K' },
    ...BARS.map(b => ({ d: pill(b), f: pill(b), plate: 'A' })),
  ]))
}

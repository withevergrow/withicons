// forge/hand/liquid/bed-double.mjs — a double bed in side view: a tall clear-glass headboard, a thick mattress on a foot leg, two plump violet pillows side by side (wm-a) and the blanket parted off by a fold groove.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_liquid-core.mjs'

// a prepared skeleton for the liquid glass model: [d, plate] centrelines, fill masses, cut-through cutouts
function glass(name, paths, fills = [], cutouts = []) {
  const ps = paths.map(([d, plate], i) => ({ id: 'p' + i, d, plate, subs: parsePath(d) }))
  return {
    name, paths: ps,
    lines: ps.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: p.plate, pathId: p.id }))),
    fills: fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(s => s.pts)) } }),
    cutouts: cutouts.map(d => ({ d, subs: parsePath(d) })),
  }
}
const circ = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`
const rr = (x0, y0, x1, y1, r) => `M${x0 + r} ${y0}H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${y1 - r}A${r} ${r} 0 0 1 ${x1 - r} ${y1}H${x0 + r}A${r} ${r} 0 0 1 ${x0} ${y1 - r}V${y0 + r}A${r} ${r} 0 0 1 ${x0 + r} ${y0}Z`
const MAT = rr(6.25, 11.5, 20.25, 14.75, 0.75)
const P1 = rr(6.5, 7.75, 8.5, 8.25, 0.25), P2 = rr(11.5, 7.75, 13.5, 8.25, 0.25)
export default function render(icon) {
  return build(glass((icon && icon.name) || 'bed-double', [
    ['M4 4 V20.25', 'K'], [MAT, 'K'], ['M20.25 15.5 V20.25', 'K'], [P1, 'A'], [P2, 'A'],
  ], [MAT, P1, P2], ['M16 9 V12.75 H23'])) || []
}

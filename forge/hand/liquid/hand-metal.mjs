// forge/hand/liquid/hand-metal.mjs — the horns hand sign in clear liquid glass: index and pinky raised, the middle and ring fingers folded as two knuckles, and a violet thumb tucked across them.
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
const PALM = 'M8.25 11 H15.75 V15.75 A3.75 3.75 0 0 1 12 19.5 A3.75 3.75 0 0 1 8.25 15.75 Z'
export default function render(icon) {
  return build(glass((icon && icon.name) || 'hand-metal', [
    ['M7.5 4.25 L8 11.5', 'K'], ['M16.5 5.75 L16 11.5', 'K'], [PALM, 'K'],
    ['M10.6 10.75 L10.6 10.75', 'K'], ['M13.4 10.75 L13.4 10.75', 'K'],
    ['M8.5 15.25 L12.75 13.75', 'A'],
  ], [PALM], ['M9.1 9 V11.25 M12 9 V11.25 M14.9 9 V11.25'])) || []
}

// forge/hand/liquid/blinds.mjs — window blinds: a clear-glass head rail, five even slats parted by cut grooves, and a violet pull cord with a pull-weight on the right (wm-a, it tugs down).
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
const BLOCK = rr(5.5, 8, 15.5, 18.5, 0.5)
const CUTS = [9.2, 11.9, 14.6, 17.3].map(y => `M3 ${y}H18`).join('')
const WEIGHT = 'M19.25 17 H20.25 L21 19.75 H18.5 Z'
export default function render(icon) {
  return build(glass((icon && icon.name) || 'blinds', [
    ['M3 3.75 H21', 'K'], [BLOCK, 'K'],
    ['M19.75 5 V16.5', 'A'], [WEIGHT, 'A'],
  ], [BLOCK, WEIGHT], [CUTS])) || []
}

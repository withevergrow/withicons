// forge/hand/liquid/skateboard.mjs — a side-view skateboard: a thick clear-glass deck with upturned kicktails, short trucks and two small violet glass wheels (wm-a, they spin).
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
const DECK = 'M3.5 10 Q4.5 11.5 6.75 11.5 H17.25 Q19.5 11.5 20.5 10 Q20 13 17.25 13 H6.75 Q4 13 3.5 10 Z'
const W1 = circ(7.25, 16.75, 0.85), W2 = circ(16.75, 16.75, 0.85)
export default function render(icon) {
  return build(glass((icon && icon.name) || 'skateboard', [
    [DECK, 'K'], [W1, 'A'], [W2, 'A'],
  ], [DECK, W1, W2])) || []
}

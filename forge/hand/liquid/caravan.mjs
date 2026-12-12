// forge/hand/liquid/caravan.mjs — a clear-glass camper in side view: a rounded body with a big window, a door groove, a tow hitch at the front and two coloured-glass wheels.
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

const BODY = 'M5 4.5 H14.5 C17.75 4.5 19.5 7 19.5 10 V14.5 A1.5 1.5 0 0 1 18 16 H4 A1.5 1.5 0 0 1 2.5 14.5 V7 A2.5 2.5 0 0 1 5 4.5 Z'
const HITCH = 'M19.5 13.5 L22 16'
const WINDOW = 'M5.5 7.5 H10 A0.75 0.75 0 0 1 10.75 8.25 V10.25 A0.75 0.75 0 0 1 10 11 H5.5 A0.75 0.75 0 0 1 4.75 10.25 V8.25 A0.75 0.75 0 0 1 5.5 7.5 Z'
const DOOR = 'M13.75 15 V8.75 A0.75 0.75 0 0 1 14.5 8 H16.25 A0.75 0.75 0 0 1 17 8.75 V15'
const W1 = circ(6, 18, 1.5), W2 = circ(12.5, 18, 1.5)
export default function render(icon) {
  return build(glass((icon && icon.name) || 'caravan', [
    [BODY, 'K'], [HITCH, 'K'], [DOOR, 'K'], [W1, 'A'], [W2, 'A'],
  ], [BODY, W1, W2], [WINDOW])) || []
}

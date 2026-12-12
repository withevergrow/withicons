// forge/hand/liquid/hockey.mjs — a thick clear-glass hockey stick with a broad blade wrapped in tape grooves, and a separate coloured-glass puck (wm-a) beside it.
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

const SHAFT = 'M16.5 2.5 L9.5 16.5'
const BLADE = 'M9 15.5 L6 19.5 C5.4 20.4 6 21.5 7.1 21.5 H14 V18 H10.75 Z'
const TAPE = 'M8.75 18.25 V21 M10.5 18.25 V21 M12.25 18.75 V21'
const PUCK = 'M17.5 17 H20 A1.5 1.5 0 0 1 21.5 18.5 V19.5 A1.5 1.5 0 0 1 20 21 H17.5 A1.5 1.5 0 0 1 16 19.5 V18.5 A1.5 1.5 0 0 1 17.5 17 Z'
export default function render(icon) {
  return build(glass((icon && icon.name) || 'hockey', [
    [SHAFT, 'K'], [BLADE, 'K'], [TAPE, 'K'], [PUCK, 'A'],
  ], [BLADE, PUCK])) || []
}

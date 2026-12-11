// forge/hand/liquid/roller-coaster.mjs — a clear-glass track: one tall hill dropping into a full vertical loop, on coloured-glass struts, with an accent glass cart cresting the hill (wm-s).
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

const TRACK = 'M1.5 18 C4.5 18 4 6.5 8 6.5 C12 6.5 11 16.5 14.5 16.5 H22.5'
const LOOP = circ(17.75, 12.5, 4)
const STRUTS = 'M4.25 14 V21.5 M11.5 13 V21.5 M17.75 18.5 V21.5'
const CART = 'M6.25 2.75 H9.75 A1.5 1.5 0 0 1 11.25 4.25 V5.5 H4.75 V4.25 A1.5 1.5 0 0 1 6.25 2.75 Z'
export default function render(icon) {
  return build(glass((icon && icon.name) || 'roller-coaster', [
    [TRACK, 'K'], [LOOP, 'K'], [STRUTS, 'A'], [CART, 'S'],
  ], [CART])) || []
}

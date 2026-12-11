// forge/hand/liquid/roller-coaster.mjs — a clear-glass track: a full vertical loop running out into a rising hill, on coloured-glass posts, with an accent glass cart cresting the hill (wm-s).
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

const TRACK = 'M1.5 15.5 H8 C12.5 15.5 12.5 7 17 7 C19.75 7 20.5 9.5 22.5 9.5'
const LOOP = circ(8, 10.5, 5)
const STRUTS = 'M8 17.5 V21.5 M13.75 12.5 V21.5 M19.75 9.5 V21.5'
const CART = 'M15.25 2.25 H18.75 A1.5 1.5 0 0 1 20.25 3.75 V5 H13.75 V3.75 A1.5 1.5 0 0 1 15.25 2.25 Z'
export default function render(icon) {
  return build(glass((icon && icon.name) || 'roller-coaster', [
    [TRACK, 'K'], [LOOP, 'K'], [STRUTS, 'A'], [CART, 'S'],
  ], [CART])) || []
}

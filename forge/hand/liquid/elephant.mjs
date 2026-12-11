// forge/hand/liquid/elephant.mjs — a clear-glass elephant in side view: a domed body and head, two sturdy legs, a raised trunk, a big round coloured-glass ear inlay, an accent glass tusk and an eye.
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

const BODY = 'M3 20.5 V11.5 C3 8 5.5 6 9 6 H14 C16.5 6 18 7.75 18 10 V11.5 C18 12.3 17.5 13 16.5 13.25 V20.5 H13 V17 H6.5 V20.5 Z'
const TRUNK = 'M17.5 12.5 C18.5 15.25 21.5 15 21.5 11.5 V6'
const EAR = 'M11 7.5 C13 7.5 14 9 14 10.75 C14 12.75 12.75 14 11 14 C9.25 14 8 12.5 8 10.75 C8 9 9 7.5 11 7.5 Z'
const TUSK = 'M16.25 14 C16.5 16 17.75 16.75 19 16.5'
export default function render(icon) {
  return build(glass((icon && icon.name) || 'elephant', [
    [BODY, 'K'], [TRUNK, 'K'], [EAR, 'A'], [TUSK, 'A'],
  ], [BODY, EAR], [circ(15.5, 9, 0.75)])) || []
}

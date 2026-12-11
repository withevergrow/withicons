// forge/hand/liquid/forklift.mjs — a clear-glass forklift in side view: a cab with an open roof frame, a clear crate on the forks, and a coloured-glass mast, fork and wheels (wm-a, the forks lift).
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

const BASE = 'M3.5 11 H12 A1.5 1.5 0 0 1 13.5 12.5 V15 H2 V12.5 A1.5 1.5 0 0 1 3.5 11 Z'
const ROOF = 'M4 11 V4.5 H10.5 L13 11'
const MAST = 'M16 2.5 V20 H22.5'
const BOX = 'M18.5 11 H21.5 V16.5 H18.5 Z'
const W1 = circ(4.75, 18.5, 1.75), W2 = circ(11.25, 18.5, 1.75)
export default function render(icon) {
  return build(glass((icon && icon.name) || 'forklift', [
    [BASE, 'K'], [ROOF, 'K'], [BOX, 'K'], [MAST, 'A'], [W1, 'A'], [W2, 'A'],
  ], [BASE, BOX, W1, W2])) || []
}

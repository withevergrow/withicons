// forge/hand/liquid/octopus.mjs — a clear-glass octopus: a round dome head with two eyes and four thick coloured-glass tentacles curling out beneath it (wm-a, they wiggle).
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

const HEAD = 'M4.5 13 V10 A7.5 7.5 0 0 1 19.5 10 V13 C19.5 14 18.5 14.5 17 14.5 H7 C5.5 14.5 4.5 14 4.5 13 Z'
const ARMS = [
  'M7 14 C7 17 3.75 17 3.75 19.5 C3.75 21 5.25 21.5 6.25 20.5',
  'M10.5 14.5 C10.5 17 9.25 18.25 9.75 21',
  'M13.5 14.5 C13.5 17 14.75 18.25 14.25 21',
  'M17 14 C17 17 20.25 17 20.25 19.5 C20.25 21 18.75 21.5 17.75 20.5',
]
export default function render(icon) {
  return build(glass((icon && icon.name) || 'octopus', [
    [HEAD, 'K'], ...ARMS.map(d => [d, 'A']),
  ], [HEAD], [circ(9.5, 9.5, 1.1), circ(14.5, 9.5, 1.1)])) || []
}

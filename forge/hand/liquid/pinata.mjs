// forge/hand/liquid/pinata.mjs — a clear-glass donkey pinata: body, raised neck and head with two ears, legs and tail, fringe grooves across the body, an eye, and a coloured-glass hanging string (wm-a).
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

const BODY = 'M5 9.5 H13 V6 C13 4.9 13.9 4 15 4 H19.5 C20.6 4 21.5 4.9 21.5 6 V7 C21.5 8.1 20.6 9 19.5 9 H17.5 V15 C17.5 15.8 16.8 16.5 16 16.5 H5 C4.2 16.5 3.5 15.8 3.5 15 V11 C3.5 10.2 4.2 9.5 5 9.5 Z'
const EARS = 'M14.25 4 L12.75 0.75 M17.25 4 L17.75 0.75'
const LEGS = 'M6 16.5 V20.5 M14.5 16.5 V20.5'
const TAIL = 'M3.5 11 L1.75 14'
const zig = y => `M5 ${y + 0.5}` + [6.25, 7.5, 8.75, 10, 11.25, 12.5, 13.75, 15].map((x, i) => ` L${x} ${i % 2 ? y + 0.5 : y - 0.5}`).join('')
const FRINGE = zig(11.75) + zig(14.5)
const STRING = 'M9 1.5 V8.5'
export default function render(icon) {
  return build(glass((icon && icon.name) || 'pinata', [
    [BODY, 'K'], [EARS, 'K'], [LEGS, 'K'], [TAIL, 'K'], [FRINGE, 'K'], [STRING, 'A'],
  ], [BODY], [circ(18.5, 6.25, 0.75)])) || []
}

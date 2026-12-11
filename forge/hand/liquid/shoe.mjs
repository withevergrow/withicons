// forge/hand/liquid/shoe.mjs — a sneaker in profile facing right: a clear-glass upper with a high heel collar, three lace grooves on the instep and a toe-cap seam, on a violet glass sole (wm-a).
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
const UPPER = 'M4.5 7 H7.25 C7.75 9.25 9.5 10.75 12 11.75 L17 13.25 C19 13.75 20 14.75 20 16 V16.25 H4 V7.5 A0.5 0.5 0 0 1 4.5 7 Z'
const LACES = 'M10.5 10.75 L9.25 12.75 M13.25 12 L12.25 14 M16 12.9 L15.25 14.9'
const CAP = 'M17.5 18 C17.5 16 17.75 14.5 18.75 13.5'
export default function render(icon) {
  return build(glass((icon && icon.name) || 'shoe', [
    [UPPER, 'K'], ['M3.75 19.75 H20.25', 'A'],
  ], [UPPER], [LACES, CAP])) || []
}

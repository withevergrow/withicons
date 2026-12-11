// forge/hand/liquid/iron.mjs — a clothes iron in profile: a clear-glass wedge body pointing left, a handle loop over the top, and a violet soleplate with a row of steam holes (wm-a, it lifts).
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
const BODY = 'M4 16.25 C4.5 13.75 7 12 11 12 H19.25 A1 1 0 0 1 20.25 13 V16.25 Z'
const HANDLE = 'M10.25 11.5 C10.25 8 11.25 6.5 13.75 6.5 H18.75 A1.5 1.5 0 0 1 20.25 8 V12'
const SOLE = rr(4.25, 19, 20.25, 20.75, 0.85)
const HOLES = [8, 11, 14, 17].map(x => circ(x, 19.9, 0.45)).join('')
export default function render(icon) {
  return build(glass((icon && icon.name) || 'iron', [
    [BODY, 'K'], [HANDLE, 'K'], ['M5 19.9 H19.5', 'A'],
  ], [BODY, SOLE], [HOLES])) || []
}

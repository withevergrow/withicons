// forge/hand/liquid/vacuum.mjs — a canister vacuum: a rounded clear-glass body with a wheel hub, a violet hose arching up and over (wm-a), a straight wand and a wide floor head.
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
const BODY = 'M3.5 18.5 V16 A3 3 0 0 1 6.5 13 H8.5 A3 3 0 0 1 11.5 16 V18.5 Z'
const HEADP = rr(16, 18.75, 20.75, 19.25, 0.25)
export default function render(icon) {
  return build(glass((icon && icon.name) || 'vacuum', [
    [BODY, 'K'], ['M16.5 4.75 L18.5 17.75', 'K'], [HEADP, 'K'],
    ['M10 12.5 C10 7 12.75 4.25 16.5 4.75', 'A'],
  ], [BODY, HEADP], [circ(7.5, 16.5, 1)])) || []
}

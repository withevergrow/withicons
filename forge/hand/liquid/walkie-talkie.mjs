// forge/hand/liquid/walkie-talkie.mjs — a two-way radio: a clear-glass body with a tall antenna, a knob, a side push-to-talk button, a small screen and a violet speaker grille with slots (wm-a).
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
const BODY = rr(7.5, 9, 16.5, 20, 1)
const SPK = rr(9.75, 14, 14.25, 18.5, 0.75)
const SLOTS = [14.75, 16, 17.25].map(y => rr(10.5, y, 13.5, y + 0.5, 0.25)).join('')
export default function render(icon) {
  return build(glass((icon && icon.name) || 'walkie-talkie', [
    [BODY, 'K'], ['M9 7.5 V2.75', 'K'], ['M14.75 7.5 V6.75', 'K'], ['M5.25 11.25 V13.5', 'K'], [SPK, 'A'],
  ], [BODY, SPK], [rr(9.5, 10, 14.5, 11.75, 0.5), SLOTS])) || []
}

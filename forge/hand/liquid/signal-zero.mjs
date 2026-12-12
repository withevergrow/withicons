// forge/hand/liquid/signal-zero.mjs — four empty signal slots: four short clear-glass stubs on the baseline, at the same weight and spacing as signal-high's bars.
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

export default function render(icon) {
  return build(glass((icon && icon.name) || 'signal-zero', [
    ['M4.5 19.5 V17.5', 'K'], ['M9.5 19.5 V17.5', 'K'], ['M14.5 19.5 V17.5', 'K'], ['M19.5 19.5 V17.5', 'K'],
  ])) || []
}

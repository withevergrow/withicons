// forge/hand/liquid/ferris-wheel.mjs — a thick clear-glass rim on a clear A-frame stand, with six coloured-glass cabins round the rim and a coloured hub (wm-a, the wheel turns).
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

const C = [12, 9.5], R = 7.8
// eight cabins hanging just outside the rim: each a coloured glass bead (a dot grows to a 2.6u disc)
const CABINS = [0, 45, 90, 135, 180, 225, 270, 315].map(a => {
  const t = a * Math.PI / 180, x = Math.round((C[0] + R * Math.cos(t)) * 100) / 100, y = Math.round((C[1] + R * Math.sin(t)) * 100) / 100
  return circ(x, y, 0.4)
})
const HUB = 'M12 9.5h0.01'
export default function render(icon) {
  return build(glass((icon && icon.name) || 'ferris-wheel', [
    [circ(12, 9.5, 5.75), 'K'], ['M12 9.5 L7.5 21.5 M12 9.5 L16.5 21.5 M5 21.5 H19', 'K'],
    [HUB, 'A'], ...CABINS.map(d => [d, 'A']),
  ])) || []
}

// forge/hand/liquid/fishing-rod.mjs — a clear-glass rod on the diagonal with an accent glass reel by the grip, and a coloured-glass line arcing from the tip down to a J hook (wm-a, it bobs).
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

const ROD = 'M3 21 L17.5 3.5'
const LINE = 'M17.5 3.5 C19.75 6 20.5 9.5 20.5 13 V17 A2.25 2.25 0 0 1 16 17 V16'
const REEL = circ(9.25, 17.25, 1.75)
export default function render(icon) {
  return build(glass((icon && icon.name) || 'fishing-rod', [
    [ROD, 'K'], [LINE, 'A'], [REEL, 'S'],
  ], [REEL])) || []
}

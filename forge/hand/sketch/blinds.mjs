// forge/hand/sketch/blinds.mjs — a window blind: a boxed valance on top, four even slats, a heavier bottom rail and a
// pull cord ending in a small weight; the generated drawing was ruled lines that read as a notepad.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, unionSets } from '../../kernel/bool.mjs'
import sketch from '../../styles/sketch.mjs'

// a skeleton-shaped object for the sketch renderer (same shape forge/lib/load.mjs prepare() builds)
function prep(name, paths, fills = [], cutouts = []) {
  const P = paths.map((p, i) => ({ id: `p${i}`, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const F = fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(s => s.pts)) } })
  const C = cutouts.map(d => ({ d, subs: parsePath(d) }))
  return {
    name, paths: P, fills: F, cutouts: C,
    lines: P.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: p.plate, pathId: p.id }))),
    fillSet: F.length ? unionSets(F.map(f => f.set)) : [],
  }
}
const dot = (cx, cy, r) => `M${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}Z`
const VALANCE = 'M2.5 3H21.5V6H2.5Z'
const SLATS = 'M4 9H17.5M4 11.75H17.5M4 14.5H17.5'
const RAIL = 'M4 17.25H17.5V19.5H4Z'
const CORD = 'M20 6V17'
export default function render(icon) {
  const name = (icon && icon.name) || 'blinds'
  return sketch.render(prep(name, [
    { d: VALANCE, plate: 'K' },
    { d: SLATS + RAIL, plate: 'K' },
    { d: CORD + dot(20, 18.75, 1.4), plate: 'A' },
  ], [VALANCE, RAIL]))
}

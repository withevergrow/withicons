// forge/hand/sketch/hockey.mjs — an ice-hockey stick with a long shaft and a clear upturned blade, and a separate puck
// drawn as a short cylinder 2.5u away; the generated drawing merged the blade into a blob puck (a golf club).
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
const SHAFT = 'M16.5 2.5L9.25 16.75'
const BLADE = 'M9.25 16.75L7.25 19.75A1.25 1.25 0 0 0 8.25 21.5H13.5V19H10.75Z'
const PUCK = 'M16 18.25A2.75 1.25 0 0 1 21.5 18.25A2.75 1.25 0 0 1 16 18.25ZM16 18.25V20A2.75 1.25 0 0 0 21.5 20V18.25'
const PUCK_FILL = 'M16 18.25A2.75 1.25 0 0 1 21.5 18.25V20A2.75 1.25 0 0 1 16 20Z'
export default function render(icon) {
  const name = (icon && icon.name) || 'hockey'
  return sketch.render(prep(name, [
    { d: SHAFT, plate: 'K' },
    { d: BLADE, plate: 'K' },
    { d: PUCK, plate: 'A' },
  ], [BLADE, PUCK_FILL]))
}

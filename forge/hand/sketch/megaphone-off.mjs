// forge/hand/sketch/megaphone-off.mjs — the sketch megaphone (mouthpiece, flaring cone, handle) with one clean slash
// laid across it, the cone broken 1.6u either side of the slash; the generated drawing crushed the cone into a cluster.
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
const MOUTH = 'M6.75 9H5A2 2 0 0 0 3 11V13A2 2 0 0 0 5 15H8L17 19.5'
const CONE = 'M10.25 7.9L17.6 4.2Q20 3 20 5.5V17.75'
const HANDLE = 'M6 15V18.5A1.5 1.5 0 0 0 7.5 20H8A1.5 1.5 0 0 0 9.5 18.5V16.75'
const RING = 'M8 11.5V15'
const FILL = 'M3 11A2 2 0 0 1 5 9H8L17.6 4.2Q20 3 20 5.5V18.5Q20 21 17.6 19.8L8 15H5A2 2 0 0 1 3 13Z'
export default function render(icon) {
  const name = (icon && icon.name) || 'megaphone-off'
  return sketch.render(prep(name, [
    { d: MOUTH + CONE, plate: 'K' },
    { d: HANDLE, plate: 'K' },
    { d: RING, plate: 'A' },
    { d: 'M3 3L21 21', plate: 'S' },
  ], [FILL]))
}

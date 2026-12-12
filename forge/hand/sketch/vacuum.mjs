// forge/hand/sketch/vacuum.mjs — a canister vacuum: domed body on two wheels, a hose arching up to the handle of a long
// wand that runs down to a wide floor nozzle; the generated drawing lost the hose and read as a boot.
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
const BODY = 'M2.5 17.5V15A4 4 0 0 1 6.5 11H9A4 4 0 0 1 13 15V17.5Z'
const WHEELS = dot(5.5, 19.5, 1.5) + dot(10, 19.5, 1.5)
const HOSE = 'M11 12C11 6.5 13 3.5 16.25 4'
const WAND = 'M15 3.75L17.5 3.25M16.25 4L18.75 18'
const NOZZLE = 'M16 18H21.5V20.5H16Z'
export default function render(icon) {
  const name = (icon && icon.name) || 'vacuum'
  return sketch.render(prep(name, [
    { d: BODY + WHEELS, plate: 'K' },
    { d: 'M2.5 14.5H13' , plate: 'K' },
    { d: HOSE, plate: 'A' },
    { d: WAND + NOZZLE, plate: 'K' },
  ], [BODY, NOZZLE], ['M2.5 14.5H13']))
}

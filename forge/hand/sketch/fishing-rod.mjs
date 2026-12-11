// forge/hand/sketch/fishing-rod.mjs — a bowed rod with a reel hung below its butt, the line dropping from the tip
// through an upright float to a J hook; the generated drawing was a bare diagonal with an overlapping bobber.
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
const ROD = 'M2.75 21.25Q9 9.25 19.5 3'
const REEL = dot(8.75, 18.75, 1.5) + 'M5.75 16.9L7.4 17.95'
const LINE = 'M19.5 3V9.5M19.5 14.5V16.25'
const FLOAT = 'M19.5 9.5C20.6 9.5 21.25 10.75 21.25 12C21.25 13.25 20.6 14.5 19.5 14.5C18.4 14.5 17.75 13.25 17.75 12C17.75 10.75 18.4 9.5 19.5 9.5ZM17.75 12H21.25'
const HOOK = 'M19.5 16.25V19.25A1.5 1.5 0 0 1 16.5 19.25V18.25'
export default function render(icon) {
  const name = (icon && icon.name) || 'fishing-rod'
  return sketch.render(prep(name, [
    { d: ROD, plate: 'K' },
    { d: REEL, plate: 'K' },
    { d: LINE + FLOAT + HOOK, plate: 'A' },
  ], [dot(8.75, 18.75, 1.5)]))
}

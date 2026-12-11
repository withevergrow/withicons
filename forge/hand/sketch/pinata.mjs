// forge/hand/sketch/pinata.mjs — a donkey pinata: one closed body-neck-head silhouette with ears, four short legs, a
// zigzag fringe band and a rope hanging from the top; the generated drawing tangled legs, fringe and rope together.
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
const BODY = 'M4 11.5A1 1 0 0 1 5 10.5H12.5V6.5A1.5 1.5 0 0 1 14 5H19A1.5 1.5 0 0 1 20.5 6.5V7.5A1.5 1.5 0 0 1 19 9H16.5V14.5A1 1 0 0 1 15.5 15.5H5A1 1 0 0 1 4 14.5Z'
const EARS = 'M14 5L13.25 2.5M16.25 5L16.75 2.5'
const LEGS = 'M5.75 15.5V19.75M8.25 15.5V19.75M12.25 15.5V19.75M14.75 15.5V19.75'
const FRINGE = 'M5.5 13.25L6.75 12.25L8 13.25L9.25 12.25L10.5 13.25L11.75 12.25L13 13.25L14.25 12.25L15 12.85'
const TAIL = 'M4 11.75L2.5 14.5'
export default function render(icon) {
  const name = (icon && icon.name) || 'pinata'
  return sketch.render(prep(name, [
    { d: BODY + EARS + LEGS + TAIL, plate: 'K' },
    { d: 'M18.25 7V7', plate: 'K' },
    { d: FRINGE, plate: 'K' },
    { d: 'M9 10.5V2.5', plate: 'A' },
  ], [BODY], [FRINGE, 'M18.25 7V7']))
}

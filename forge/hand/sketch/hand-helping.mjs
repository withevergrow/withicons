// forge/hand/sketch/hand-helping.mjs — an open hand reaching out palm up from a cuff, thumb raised and four stacked
// fingertips, offering a small heart above the palm; the generated drawing was a flat blob with a thumb stub.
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
const CUFF = 'M2.5 12V21.5'
const HAND = 'M4.25 13.5H8C9.25 13.5 10 12.75 10.75 11.5L11 11A1.1 1.1 0 0 1 12.9 12.1L12.25 13.25H19.5A1 1 0 0 1 19.5 15.25H19.25A1 1 0 0 1 19.25 17.25H18.75A1 1 0 0 1 18.75 19.25H17.75A1 1 0 0 1 17.75 21.25H4.25'
const FINGERS = 'M19.25 15.25H15M18.75 17.25H14.5M17.75 19.25H14'
const HAND_FILL = 'M4.25 13.5H8C9.25 13.5 10 12.75 10.75 11.5L11 11A1.1 1.1 0 0 1 12.9 12.1L12.25 13.25H19.5A1 1 0 0 1 19.5 15.25H19.25A1 1 0 0 1 19.25 17.25H18.75A1 1 0 0 1 18.75 19.25H17.75A1 1 0 0 1 17.75 21.25H4.25Z'
const HEART = 'M14 9C11.25 7.25 10 6 10 4.75A2 2 0 0 1 14 4.1A2 2 0 0 1 18 4.75C18 6 16.75 7.25 14 9Z'
export default function render(icon) {
  const name = (icon && icon.name) || 'hand-helping'
  return sketch.render(prep(name, [
    { d: CUFF, plate: 'A' },
    { d: HAND + FINGERS, plate: 'K' },
    { d: HEART, plate: 'K' },
  ], [HAND_FILL, HEART], [FINGERS]))
}

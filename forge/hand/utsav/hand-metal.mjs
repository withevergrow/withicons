// forge/hand/utsav/hand-metal.mjs — the rock-on horns: a compact marigold fist with the index and little fingers raised
// as two clear horns, the middle and ring fingers folded (two knuckles and their tucked tips) and the thumb laid across
// them, every finger parted by a plum seam. The generated drawing read as a U-shaped blob or a boot.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf, roundStrokeSet } from '../../kernel/bool.mjs'
import { utsavNodes, C, discD } from '../../styles/_utsav-core.mjs'

// a skeleton for the style's own utsav recipe: fills are path data or region sets, cuts are path data or rings
const ringsOf = x => typeof x === 'string' ? parsePath(x).map(s => s.pts) : x
const thick = (pts, w) => roundStrokeSet(pts, w)
function skeleton(name, paths0, fills0, cuts0 = []) {
  const paths = paths0.map(([d, plate], i) => ({ id: 'p' + i, d, plate, subs: parsePath(d) }))
  const fills = fills0.map(f => ({ set: setOf(ringsOf(f)) }))
  const cutouts = cuts0.flatMap(c => ringsOf(c)).map(pts => ({ subs: [{ pts, closed: true }] }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
// a thin slit along a polyline (a plum seam once the outline closes over it)
const slit = (pts, w = 0.4) => roundStrokeSet(pts, w)

const FIST = 'M8 10.25H16A2.25 2.25 0 0 1 18.25 12.5V17.5A3.75 3.75 0 0 1 14.5 21.25H9.5A3.75 3.75 0 0 1 5.75 17.5V12.5A2.25 2.25 0 0 1 8 10.25Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'hand-metal'
  const fills = [
    FIST,
    thick([[6.9, 3.4], [7.5, 12]], 2.9),      // index horn
    thick([[17.2, 4.6], [16.6, 12]], 2.7),    // little-finger horn
    thick([[10.6, 10.4], [13.4, 10.4]], 2.6), // the folded middle and ring knuckles
  ]
  const cuts = [
    slit([[9.15, 8.4], [9.15, 13.5]]), slit([[14.95, 8.6], [14.95, 13.5]]), slit([[12.05, 8.9], [12.05, 12.7]], 0.4),
    slit([[9.15, 13.5], [14.95, 13.5]]),
    // the thumb laid across the folded fingers
    slit([[5.5, 15.1], [13.9, 15.1], [15.3, 15.6], [15.85, 16.6], [15.3, 17.6], [13.9, 18.1], [9.4, 18.1]]),
  ]
  return utsavNodes(skeleton(name, [], fills, cuts))
}

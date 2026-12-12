// forge/hand/utsav/hand-grab.mjs — a clenched grabbing hand seen from the front: four curled marigold fingers with round
// knuckles parted by plum seams, the thumb wrapped over them from the left, a wrist stub in a pink kurta cuff. The
// generated drawing read as a baseball glove or a loaf (three slits, no thumb, no wrist).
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

const BODY = 'M7.25 6.75H16.75A2.25 2.25 0 0 1 19 9V13.5A4.75 4.75 0 0 1 14.25 18.25H9.75A4.75 4.75 0 0 1 5 13.5V9A2.25 2.25 0 0 1 7.25 6.75Z'
const WRIST = 'M9.25 16H14.75V19H9.25Z'
const CUFF = 'M8.75 19.25H15.25A.75 .75 0 0 1 16 20V21.25A.75 .75 0 0 1 15.25 22H8.75A.75 .75 0 0 1 8 21.25V20A.75 .75 0 0 1 8.75 19.25Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'hand-grab'
  const fills = [BODY, WRIST, CUFF]
  for (const x of [6.65, 10, 13.35, 16.7]) fills.push(thick([[x, 6.4], [x, 8]], 3))
  const cuts = [
    slit([[8.33, 5], [8.33, 12.4]]), slit([[11.68, 4.8], [11.68, 12.2]]), slit([[15.03, 5], [15.03, 12.4]]),
    // curled finger tips and the thumb wrapped over them
    slit([[4.6, 12.4], [12.2, 12.2], [13.6, 12.7], [14.2, 13.7], [13.6, 14.7], [12.2, 15.1], [8.2, 15.2]]),
    slit([[15.03, 12.4], [19.4, 12.4]]),
  ]
  return utsavNodes(skeleton(name, [[CUFF, 'A']], fills, cuts))
}

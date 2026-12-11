// forge/hand/utsav/person-dancing.mjs — a chunky dancer mid-twirl: round marigold head, one thick arm thrown up high and
// the other out to the side, a flared rani-pink anarkali with a gold hem swinging over the hips, one leg planted and one
// kicked out. The generated drawing was a thin one-weight stick figure in disjointed segments.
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

const DRESS = 'M10.6 7.35H13.1A1.1 1.1 0 0 1 14.15 8.6L14.4 10.6L16.6 15.1A.8 .8 0 0 1 15.9 16.25H7.6A.8 .8 0 0 1 6.95 15L9.4 10.4L9.55 8.4A1.1 1.1 0 0 1 10.6 7.35Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'person-dancing'
  const W = 2.5
  const fills = [
    thick([[11.2, 3.9], [11.2, 3.92]], 5.2),                // head
    thick([[13.3, 8.6], [16.2, 7.2], [18.6, 3.4]], W),      // arm thrown up
    thick([[10.3, 8.8], [7.1, 10.2], [4.6, 8.9]], W),       // arm out to the side
    thick([[12.6, 15.4], [13.4, 18.1], [12.9, 21]], 2.8),   // planted leg
    thick([[10.8, 15.4], [8.9, 17.6], [5.9, 19.2]], 2.8),   // kicked leg
  ]
  const ink = { stroke: C.ink, 'stroke-width': 0.62, 'stroke-linejoin': 'round' }
  return [
    ...utsavNodes(skeleton(name, [], fills)),
    ['path', { d: DRESS, fill: C.c3, ...ink, class: 'wm-k' }],
    ['path', { d: 'M8 14.75H15.55', fill: 'none', stroke: C.edge, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: discD(9.6, 13.4, 0.28) + discD(11.75, 13.4, 0.28) + discD(13.9, 13.4, 0.28), fill: C.shine, class: 'wm-shine' }],
  ]
}

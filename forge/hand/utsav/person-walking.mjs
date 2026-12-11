// forge/hand/utsav/person-walking.mjs — a chunky figure in mid-stride facing right: round marigold head, thick limbs with
// one arm swinging forward and one back, legs in a clear stride, and a rani-pink kurta with a gold hem
// over the torso. The generated drawing was a thin stick figure with a faint body.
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

const KURTA = 'M12.1 7.1H14.5A1.2 1.2 0 0 1 15.65 8.55L15 13.9H10.1L10.95 8.1A1.2 1.2 0 0 1 12.1 7.1Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'person-walking'
  const W = 2.5
  const fills = [
    thick([[14.5, 3.9], [14.5, 3.92]], 5.2),                 // head
    thick([[13.2, 8.6], [10.6, 11.3], [8.6, 13.4]], W),     // back arm
    thick([[14.4, 8.6], [16.2, 11.1], [18.9, 11.9]], W),         // front arm
    thick([[13, 12], [12.5, 14.6]], 3.6),                 // hips under the kurta
    thick([[13.1, 14], [15.2, 17.4], [16.4, 20.9]], 2.8),      // front leg
    thick([[11.8, 14], [10.3, 17.7], [7.6, 20.6]], 2.8),   // back leg
  ].filter(Boolean)
  const ink = { stroke: C.ink, 'stroke-width': 0.62, 'stroke-linejoin': 'round' }
  return [
    ...utsavNodes(skeleton(name, [], fills)),
    ['path', { d: KURTA, fill: C.c3, ...ink, class: 'wm-k' }],
    ['path', { d: 'M10.75 12.6H15.05', fill: 'none', stroke: C.edge, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}

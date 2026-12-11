// forge/hand/utsav/cow.mjs — a cow's face, front on and symmetric: one marigold head with the ears and short curved horns
// grown out of it, two plum eyes with cream catch-lights, a broad cream muzzle with two plum nostrils and a little pink
// forelock tilak. The generated drawing was a collage of patches with the horns and ears floating off the head.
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

const HEAD = 'M8.75 5H15.25A3 3 0 0 1 18.25 8C18.25 10.75 17.5 12.75 17.25 15H6.75C6.5 12.75 5.75 10.75 5.75 8A3 3 0 0 1 8.75 5Z'
const MUZZLE = 'M12 13C16 13 18 14.6 18 17.1C18 19.6 15.7 21.25 12 21.25C8.3 21.25 6 19.6 6 17.1C6 14.6 8 13 12 13Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'cow'
  const fills = [
    HEAD,
    thick([[2.9, 10.1], [6.5, 8.6]], 2.5), thick([[21.1, 10.1], [17.5, 8.6]], 2.5), // ears
    thick([[7.6, 5.6], [6.1, 4.3], [5.9, 2.5]], 1.9), thick([[16.4, 5.6], [17.9, 4.3], [18.1, 2.5]], 1.9), // horns
  ]
  const ink = { stroke: C.ink, 'stroke-width': 0.62, 'stroke-linejoin': 'round' }
  // the style's centre rosette would land on the face: the face carries the eyes and the tilak instead
  const body = utsavNodes(skeleton(name, [], fills)).filter(n => !(n[1] && n[1].class === 'wm-shine' && (n[1]['stroke-width'] === 0.28 || n[1]['stroke-width'] === 0.24)))
  return [
    ...body,
    ['path', { d: MUZZLE, fill: C.shine, ...ink, class: 'wm-k' }],
    ['path', { d: 'M8.4 18.6C9.4 19.75 10.6 20.15 12 20.15C13.4 20.15 14.6 19.75 15.6 18.6', fill: 'none', stroke: C.edge, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: discD(10, 16.9, 0.85) + discD(14, 16.9, 0.85) + discD(9.2, 10.2, 1) + discD(14.8, 10.2, 1), fill: C.ink, class: 'wm-k' }],
    ['path', { d: discD(8.85, 9.85, 0.34) + discD(14.45, 9.85, 0.34), fill: C.shine, class: 'wm-shine' }],
    ['path', { d: 'M12 7L12.85 8.4L12 9.8L11.15 8.4Z', fill: C.c3, ...ink, 'stroke-width': 0.4, class: 'wm-k' }],
  ]
}

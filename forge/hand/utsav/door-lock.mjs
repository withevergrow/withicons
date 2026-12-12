// forge/hand/utsav/door-lock.mjs — a whole marigold door (two plum-lined panels, a gold knob, its gold inner line) with a
// small teal padlock and pink shackle standing clear at its lower right. The generated drawing read as an L or a boot,
// with the lock badge covering the door's edge and base and a lumpy shackle.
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

const DOOR = 'M5.25 2.75H12.75A1.25 1.25 0 0 1 14 4V21.25H4V4A1.25 1.25 0 0 1 5.25 2.75Z'
const PANELS = 'M6.25 5H11.75V10.25H6.25ZM6.25 14H11.75V19H6.25Z'
const LOCK = 'M16.25 14.5H20.75A1 1 0 0 1 21.75 15.5V20.25A1 1 0 0 1 20.75 21.25H16.25A1 1 0 0 1 15.25 20.25V15.5A1 1 0 0 1 16.25 14.5Z'
const SHACKLE = 'M16.75 14.6V12.75A1.75 1.75 0 0 1 20.25 12.75V14.6'

export default function render(icon) {
  const name = (icon && icon.name) || 'door-lock'
  // no centre rosette: the door carries its panels instead
  const body = utsavNodes(skeleton(name, [], [DOOR])).filter(n => !(n[1] && n[1].class === 'wm-shine' && (n[1]['stroke-width'] === 0.28 || n[1]['stroke-width'] === 0.24)))
  const ink = { stroke: C.ink, 'stroke-width': 0.62, 'stroke-linejoin': 'round' }
  return [
    ...body,
    ['path', { d: PANELS, fill: C.c2, ...ink, 'stroke-width': 0.5, class: 'wm-k' }],
    ['path', { d: discD(12.5, 12.1, 0.75), fill: C.accent, ...ink, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: SHACKLE, fill: 'none', stroke: C.ink, 'stroke-width': 2, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: SHACKLE, fill: 'none', stroke: C.c3, 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: LOCK, fill: C.c4, ...ink, class: 'wm-s' }],
    ['path', { d: discD(18.5, 17.3, 0.68) + 'M18.08 17.65H18.92L18.8 19.2H18.2Z', fill: C.ink, class: 'wm-s' }],
    ['path', { d: 'M16.2 15.45H17.7', fill: 'none', stroke: C.shine, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}

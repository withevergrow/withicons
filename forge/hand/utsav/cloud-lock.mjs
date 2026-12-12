// forge/hand/utsav/cloud-lock.mjs — a marigold cloud with its gold inner line and saree-border bindus, and a small teal
// padlock centred in its lower half with a clear pink shackle and a plum keyhole, well clear of the cloud's outline.
// The generated drawing had an oversized padlock in a petal halo, sitting low and merging with the cloud's bottom.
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

const CLOUD = 'M6.75 20A4.5 4.5 0 0 1 5.6 11.15A6.6 6.6 0 0 1 18.1 9.55A5.25 5.25 0 0 1 17.75 20Z'
const LOCK = 'M9.9 12.6H14.1A.9 .9 0 0 1 15 13.5V16.6A.9 .9 0 0 1 14.1 17.5H9.9A.9 .9 0 0 1 9 16.6V13.5A.9 .9 0 0 1 9.9 12.6Z'
const SHACKLE = 'M10.5 12.7V11.4A1.5 1.5 0 0 1 13.5 11.4V12.7'

export default function render(icon) {
  const name = (icon && icon.name) || 'cloud-lock'
  // no centre rosette: the padlock takes the cloud's middle
  const body = utsavNodes(skeleton(name, [], [CLOUD])).filter(n => !(n[1] && n[1].class === 'wm-shine' && (n[1]['stroke-width'] === 0.28 || n[1]['stroke-width'] === 0.24)))
  const ink = { stroke: C.ink, 'stroke-width': 0.62, 'stroke-linejoin': 'round' }
  return [
    ...body,
    ['path', { d: SHACKLE, fill: 'none', stroke: C.ink, 'stroke-width': 2, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: SHACKLE, fill: 'none', stroke: C.c3, 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: LOCK, fill: C.c4, ...ink, class: 'wm-s' }],
    ['path', { d: discD(12, 14.6, 0.62) + 'M11.6 14.9H12.4L12.3 16.3H11.7Z', fill: C.ink, class: 'wm-s' }],
    ['path', { d: 'M9.85 13.45H11.4', fill: 'none', stroke: C.shine, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}

// forge/hand/utsav/forklift.mjs — a forklift facing right: a marigold body with a roll-cage cab and a tall mast at the
// front, a pink carriage whose fork runs out along the floor carrying a teal crate, and two pink wheels set into the
// body. The generated drawing read as a cart with goggle wheels and a mast detached to the right, with no forks or load.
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

const BODY = 'M3.5 11.5H15V18H2.5V12.5A1 1 0 0 1 3.5 11.5Z'
const CAGE = 'M4.75 11.5L5.75 5H11.25L12.75 11.5'
const MAST = 'M15.25 3V19.75'
const FORK = 'M16.75 8.75H17.9V18.85H22.1A.7 .7 0 0 1 22.1 20.25H16.75Z'
const CRATE = 'M18.5 12.75H22.25V18.85H18.5Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'forklift'
  const body = utsavNodes(skeleton(name, [[CAGE, 'K'], [MAST, 'K']], [BODY]))
    .filter(n => !(n[1] && n[1].class === 'wm-shine' && (n[1]['stroke-width'] === 0.28 || n[1]['stroke-width'] === 0.24)))
  const ink = { stroke: C.ink, 'stroke-width': 0.62, 'stroke-linejoin': 'round' }
  const wheel = (x, y, r) => discD(x, y, r)
  return [
    ...body,
    ['path', { d: CRATE, fill: C.c4, ...ink, class: 'wm-a' }],
    ['path', { d: 'M18.5 15.8H22.25', fill: 'none', stroke: C.edge, 'stroke-width': 0.45, class: 'wm-a' }],
    ['path', { d: FORK, fill: C.c3, ...ink, class: 'wm-a' }],
    ['path', { d: wheel(6, 18.75, 2.6) + wheel(12.6, 19.1, 2.2), fill: C.c3, ...ink, class: 'wm-k' }],
    ['path', { d: wheel(6, 18.75, 0.95) + wheel(12.6, 19.1, 0.8), fill: C.shine, ...ink, 'stroke-width': 0.4, class: 'wm-k' }],
  ]
}

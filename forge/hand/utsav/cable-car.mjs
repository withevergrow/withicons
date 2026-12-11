// forge/hand/utsav/cable-car.mjs — a cable car: a gold rope cable running diagonally across the top, a pink grip wheel on
// it, a hanger down to a rounded marigold cabin with three windows and a pink skirt band. The generated drawing was a bar
// floating over a windowless box (read as a seesaw or a bus).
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

const CABIN = 'M7.75 8.75H16.25A3.25 3.25 0 0 1 19.5 12V18.25A2.75 2.75 0 0 1 16.75 21H7.25A2.75 2.75 0 0 1 4.5 18.25V12A3.25 3.25 0 0 1 7.75 8.75Z'
const WINDOWS = 'M6.6 11.1H9.4V15H6.6ZM10.6 11.1H13.4V15H10.6ZM14.6 11.1H17.4V15H14.6Z'
const CABLE = 'M1.75 6.6L22.25 2.4'

export default function render(icon) {
  const name = (icon && icon.name) || 'cable-car'
  const body = utsavNodes(skeleton(name, [['M12 4.6V9.25', 'K']], [CABIN], [WINDOWS]))
    .filter(n => !(n[1] && n[1].class === 'wm-shine' && (n[1]['stroke-width'] === 0.28 || n[1]['stroke-width'] === 0.24)))
  const ink = { stroke: C.ink, 'stroke-width': 0.62, 'stroke-linejoin': 'round' }
  const defs = body.filter(n => n[0] === 'defs'), parts = body.filter(n => n[0] !== 'defs')
  return [
    ...defs,
    ['path', { d: CABLE, fill: 'none', stroke: C.ink, 'stroke-width': 1.7, 'stroke-linecap': 'round' }],
    ['path', { d: CABLE, fill: 'none', stroke: C.accent, 'stroke-width': 0.6, 'stroke-linecap': 'round' }],
    ...parts,
    ['path', { d: 'M4.85 17.75H19.15V18.25A2.4 2.4 0 0 1 16.75 20.65H7.25A2.4 2.4 0 0 1 4.85 18.25Z', fill: C.c3, ...ink, 'stroke-width': 0.5, class: 'wm-k' }],
    ['path', { d: discD(12, 4.35, 1.25), fill: C.c3, ...ink, class: 'wm-k' }],
    ['path', { d: discD(12, 4.35, 0.4), fill: C.shine, class: 'wm-k' }],
  ]
}

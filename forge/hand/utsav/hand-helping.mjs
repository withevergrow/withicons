// forge/hand/utsav/hand-helping.mjs — an open hand palm-up offering a sprout: a pink kurta cuff at the left, a marigold
// palm with four stacked fingers (plum seams between them) reaching right and the thumb raised, a teal two-leaf sprout
// growing above the palm. The generated drawing read as a lumpy blob with no fingers.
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

const CUFF = 'M3.25 12.75H5.5V21.25H3.25A.75 .75 0 0 1 2.5 20.5V13.5A.75 .75 0 0 1 3.25 12.75Z'
const PALM = 'M6.5 13.5H13V21H9A2.5 2.5 0 0 1 6.5 18.5Z'
const FINGERS = [[14.4, 20.4], [16.3, 21.1], [18.2, 20.6], [20.1, 19.4]]
const STEM = 'M15 12.5C15 10.25 15.25 8.4 15.75 6.75'
const LEAF_L = 'M15.05 10.4C14.5 8.1 12.6 6.9 10.25 7C10.6 9.4 12.6 10.8 15.05 10.4Z'
const LEAF_R = 'M15.75 6.75C16.4 4.1 18.5 2.6 21.25 2.75C21 5.5 18.6 7.25 15.75 6.75Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'hand-helping'
  const fills = [PALM, thick([[8, 14.5], [11, 11.6]], 2.1)]
  for (const [y, x] of FINGERS) fills.push(thick([[11.5, y], [x - 0.85, y]], 1.7))
  const cuts = [
    slit([[13.25, 15.35], [22, 15.35]]), slit([[13.25, 17.25], [22, 17.25]]), slit([[13.25, 19.15], [22, 19.15]]),
    slit([[11.2, 13.55], [12.9, 13.55]], 0.45),
  ]
  const nodes = utsavNodes(skeleton(name, [[CUFF, 'A']], [...fills, CUFF], cuts))
  const ink = { stroke: C.ink, 'stroke-width': 0.62, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
  return [
    ...nodes,
    ['path', { d: STEM, fill: 'none', ...ink, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: STEM, fill: 'none', stroke: C.c4, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: LEAF_L + LEAF_R, fill: C.c4, ...ink, class: 'wm-k' }],
    ['path', { d: 'M14.4 9.8C13.6 8.8 12.6 8.2 11.3 7.85M16.5 5.9C17.4 4.8 18.6 4.1 20.1 3.8', fill: 'none', stroke: C.edge, 'stroke-width': 0.36, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}

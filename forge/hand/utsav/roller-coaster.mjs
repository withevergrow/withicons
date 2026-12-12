// forge/hand/utsav/roller-coaster.mjs — a roller coaster on its ground line: a broad marigold track climbing a hill,
// dropping into a full loop and running out to the right, carried on solid pillars, with a pink car and a cream window
// riding over the crest. The generated drawing was detached thin strokes with a floating car and no filled mass.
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

const TRACK = 'M2 17C3.9 17 4.6 7.25 8.25 7.25C11.9 7.25 12.1 17.25 15 17.25H22'
const LOOP = 'M18.25 17.25A3.75 3.75 0 1 1 18.26 17.25'
const CAR = 'M6.15 3.15H10.35A.9 .9 0 0 1 11.25 4.05V5.85H5.25V4.05A.9 .9 0 0 1 6.15 3.15Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'roller-coaster'
  const fills = [
    thick(parsePath(TRACK)[0].pts, 2.5),
    thick(parsePath(LOOP)[0].pts, 2.1),
    thick([[2, 20.9], [22, 20.9]], 1.7),                                   // ground
    thick([[5.3, 12.5], [5.3, 20.6]], 1.7),                        // pillars
    thick([[11.5, 12.5], [11.5, 20.6]], 1.7), thick([[21.25, 17.5], [21.25, 20.6]], 1.6),
  ]
  const body = utsavNodes(skeleton(name, [], fills))
    .filter(n => !(n[1] && n[1].class === 'wm-shine' && (n[1]['stroke-width'] === 0.28 || n[1]['stroke-width'] === 0.24)))
  const ink = { stroke: C.ink, 'stroke-width': 0.62, 'stroke-linejoin': 'round' }
  return [
    ...body,
    ['path', { d: CAR, fill: C.c3, ...ink, class: 'wm-s' }],
    ['path', { d: 'M7.1 3.95H9.4V5H7.1Z', fill: C.shine, class: 'wm-s' }],
    ['path', { d: discD(6.65, 6.2, 0.65) + discD(9.85, 6.2, 0.65), fill: C.c4, ...ink, 'stroke-width': 0.4, class: 'wm-s' }],
  ]
}

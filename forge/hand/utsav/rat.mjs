// forge/hand/utsav/rat.mjs — a festive side-view rat facing right: a long marigold body arching to a pointed snout, a
// round ear with a rani-pink lining, a plum eye with a cream catchlight, a pink nose, two little feet and a long pink
// tail curling under the rump. The generated drawing (from the rat skeleton) read as a slipper with a ring for an eye;
// this feeds a rat-shaped skeleton (taller round ear, slimmer body, feet that clear the belly) through the style's own
// utsav recipe, then prints the face on top. Motion: the whole rat wiggles (wm-k); ear, tail and feet are wm-a.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { utsavNodes, C } from '../../styles/_utsav-core.mjs'

function skeleton(name, paths0, fills0) {
  const paths = paths0.map(([d, plate], i) => ({ id: 'p' + i, d, plate, subs: parsePath(d) }))
  const fills = fills0.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(s => s.pts)) } })
  return { name, paths, fills, cutouts: [], lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
const BODY = 'M7 17C4.75 17 3.75 15.5 3.75 13.5C3.75 10.25 6.5 8.25 10.25 8.25C13.25 8.25 15.5 9.25 17.25 11L21 14.25C21.75 14.9 21.4 15.9 20.5 16L17.5 16.4C16.6 16.8 15.75 17 14.75 17Z'
const EAR = 'M12.1 9A2.3 2.3 0 1 1 15.9 9.1'
const TAIL = 'M4.5 15.75C2.25 16 1.5 17.75 2.25 19C3 20.25 5.25 20.5 7.75 19.75'
const FEET = ['M9.25 16H11V18.25A0.88 0.88 0 0 1 9.25 18.25Z', 'M14.25 16H16V18.25A0.88 0.88 0 0 1 14.25 18.25Z']

export default function render(icon) {
  const name = (icon && icon.name) || 'rat'
  const nodes = utsavNodes(skeleton(name, [[BODY, 'K'], [EAR, 'A'], [TAIL, 'A']], [BODY, EAR + 'Z', ...FEET]))
  return [
    ...nodes,
    // whiskers, eye and nose printed on top
    ['path', { d: 'M19.25 14.6L22.25 13.75M19.4 15.35L22.4 15.9', stroke: C.ink, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['circle', { cx: 16.85, cy: 12.35, r: 0.95, fill: C.ink, class: 'wm-k' }],
    ['circle', { cx: 16.6, cy: 12.05, r: 0.32, fill: C.shine, class: 'wm-k' }],
    ['circle', { cx: 21, cy: 15.1, r: 0.7, fill: C.c3, stroke: C.ink, 'stroke-width': 0.4, class: 'wm-k' }],
  ]
}

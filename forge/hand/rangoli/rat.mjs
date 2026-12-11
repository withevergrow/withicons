// forge/hand/rangoli/rat.mjs — a festive side-view rat facing right: a long glowing marigold body arching to a pointed
// snout, a round rani-pink ear, a dark eye with a white catchlight, a pink nose, whiskers, two little feet and a long
// pink tail curling under the rump. The generated drawing (from the rat skeleton) read as a slipper with a ring for an
// eye; this feeds a rat-shaped skeleton (taller round ear, slimmer body, feet that clear the belly) through the style's
// own rangoli recipe (glow body, second-gradient parts, lip, shine, corner marigold), then prints the face on top.
// Motion: the whole rat wiggles (wm-k); ear, tail and feet are wm-a.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build, col } from '../../styles/_rangoli-core.mjs'

function skeleton(name, paths0, fills0) {
  const paths = paths0.map(([d, plate], i) => ({ id: 'p' + i, d, plate, subs: parsePath(d) }))
  const fills = fills0.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(s => s.pts)) } })
  return { name, paths, fills, cutouts: [], lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
const BODY = 'M7 17C4.75 17 3.75 15.5 3.75 13.5C3.75 10.25 6.5 8.25 10.25 8.25C13.25 8.25 15.5 9.25 17.25 11L21 14.25C21.75 14.9 21.4 15.9 20.5 16L17.5 16.4C16.6 16.8 15.75 17 14.75 17Z'
const EAR = 'M11.75 8A2.25 2.25 0 1 1 16.25 8A2.25 2.25 0 1 1 11.75 8Z'
const TAIL = 'M4.5 15.75C2.25 16 1.5 17.75 2.25 19C3 20.25 5.25 20.5 7.75 19.75'
const FEET = ['M9 16H11V18.5A1 1 0 0 1 9 18.5Z', 'M14 16H16V18.5A1 1 0 0 1 14 18.5Z']

export default function render(icon) {
  const name = (icon && icon.name) || 'rat'
  const nodes = build(skeleton(name, [[BODY, 'K'], [EAR, 'K'], [TAIL, 'A']], [BODY, EAR]))
  const g = n => `url(#wg-rangoli-${name}-${n})`
  // feet go behind the body (straight after the defs and the lip), the ear is part of the glowing mass with a pink lining printed on it
  const feet = FEET.map(d => ['path', { d, fill: g(0), class: 'wm-a' }])
  const at = nodes.findIndex(n => n[0] !== 'defs' && (n[1] || {}).class !== 'wm-shadow' && (n[1] || {}).class !== 'wm-deco')
  nodes.splice(at < 0 ? 1 : at, 0, ...feet)
  return [
    ...nodes,
    ['path', { d: 'M11.85 8.75A2.25 2.25 0 0 0 16.15 8.75', stroke: col('c2'), 'stroke-width': 0.5, 'stroke-linecap': 'round', 'stroke-opacity': 0.85, class: 'wm-a' }],
    ['circle', { cx: 14, cy: 7.85, r: 1.3, fill: g(0), class: 'wm-a' }],
    // whiskers, eye and nose printed on top
    ['path', { d: 'M19.25 14.6L22.25 13.75M19.4 15.35L22.4 15.9', stroke: col('shadow'), 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['circle', { cx: 16.85, cy: 12.35, r: 0.95, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: 16.6, cy: 12.05, r: 0.32, fill: col('shine'), class: 'wm-k' }],
    ['circle', { cx: 21, cy: 15.1, r: 0.7, fill: col('c3'), stroke: col('shadow'), 'stroke-width': 0.4, class: 'wm-k' }],
  ]
}

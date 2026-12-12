// forge/hand/valentine/iron.mjs — a clothes iron facing left: a rosy pointed shell with a chocolate handle loop and gold dial over a cream soleplate with steam holes, two steam wisps rising; the generated wedge read as a shoe.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const r2 = v => Math.round(v * 100) / 100
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
// halos (cream die-cut rim) go behind every body; bodies carry the berry outline
function kit() {
  const h = [], b = []
  return {
    h, b,
    body(tag, g, fill, cls = 'wm-k', w = 0.72) {
      h.push([tag, { ...g, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: cls }])
      b.push([tag, { ...g, fill, stroke: C.ink, 'stroke-width': w, 'stroke-linejoin': 'round', class: cls }])
    },
    // a round tube: ink outline under a coloured core (w = outer width without the ink)
    tube(d, w, color, cls = 'wm-k') {
      h.push(['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': r2(w + 1.82), ...LJ, class: cls }])
      b.push(['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': r2(w + 0.72), ...LJ, class: cls }])
      b.push(['path', { d, fill: 'none', stroke: color, 'stroke-width': r2(w - 0.72), ...LJ, class: cls }])
    },
    add(...n) { b.push(...n) },
  }
}
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const dot = (cx, cy, r = 0.4, cls = 'wm-shine') => ['circle', { cx, cy, r, fill: C.shine, 'fill-opacity': 0.9, class: cls }]
const shade = (d, o = 0.5, cls = 'wm-shadow') => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: cls }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]

const G = 'url(#wg-valentine-iron-0)'
const SHELL = 'M2.5 16.5C3 12.75 6 10.75 10.5 10.75H19A2.5 2.5 0 0 1 21.5 13.25V16.5Z'
const SOLE = 'M2.5 16.25H21.5V17.75A1.25 1.25 0 0 1 20.25 19H4.75C3.25 19 2.35 17.75 2.5 16.25Z'

export default function render() {
  const k = kit()
  // steam puffs rising (wm-a)
  k.h.push(['path', { d: 'M4.5 9.5C3.5 8.5 5.5 7.5 4.5 6.25M7.5 8.25C6.5 7.25 8.5 6.25 7.5 5', fill: 'none', stroke: C.c4, 'stroke-width': 2.9, ...LJ, class: 'wm-a' }])
  k.add(['path', { d: 'M4.5 9.5C3.5 8.5 5.5 7.5 4.5 6.25M7.5 8.25C6.5 7.25 8.5 6.25 7.5 5', fill: 'none', stroke: C.c1, 'stroke-width': 1.2, ...LJ, class: 'wm-a' }])
  // handle loop
  k.tube('M10.5 11V9.5C10.5 7.5 11.5 6.25 13.5 6.25H19.25A1.5 1.5 0 0 1 20.75 7.75V11', 1.6, C.c3)
  // shell
  k.body('path', { d: SHELL }, G)
  k.add(shade('M21.1 13.25V16.1H14V15.6H19.9C20.5 15.6 20.6 15.3 20.6 14.8V13.2Z', 0.55))
  k.add(shine('M4.4 14.6C5.3 12.9 7.2 11.95 9.6 11.85'))
  // dial
  k.body('circle', { cx: 17.25, cy: 13.6, r: 1.25 }, C.tint, 'wm-k', 0.55)
  k.add(['path', { d: 'M17.25 13.6V12.75', fill: 'none', stroke: C.ink, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }])
  // pointed cream soleplate with steam holes
  k.body('path', { d: SOLE }, C.c4)
  let holes = []
  for (const x of [7, 10, 13, 16, 19]) holes.push(['circle', { cx: x, cy: 17.6, r: 0.45, fill: C.c2, class: 'wm-k' }])
  k.add(...holes)
  return [
    ['defs', {}, [lin('wg-valentine-iron-0', 9, 10.75, 12, 16.5)]],
    ...k.h,
    heart(20.5, 3.25, 1.3),
    ...k.b,
  ]
}

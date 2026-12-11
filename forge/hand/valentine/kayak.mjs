// forge/hand/valentine/kayak.mjs — a kayak from above: a long pointed rosy hull with a centre ridge, a chocolate cockpit ring and a double-bladed paddle crossing it (plate A, it strokes) with red blades, over a little cream ripple; the generated diagonal leaf read as a fish.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const r2 = v => Math.round(v * 100) / 100
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
// the cream die-cut rim behind a shape, an ink-outlined fill, a round ink-cased tube
const rim = (d, cls = 'wm-k', w = 1.82) => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': r2(w), ...LJ, class: cls }]
const ink = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, ...LJ, class: cls }]
const tubeRim = (d, w, cls = 'wm-k') => rim(d, cls, w + 1.82)
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': r2(w + 0.72), ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': r2(w - 0.72), ...LJ, class: cls }],
]
const line = (d, color, w, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: color, 'stroke-width': w, ...LJ, class: cls }]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const dot = (cx, cy, r = 0.4, cls = 'wm-shine') => ['circle', { cx, cy, r, fill: C.shine, 'fill-opacity': 0.9, class: cls }]
const shade = (d, o = 0.5, cls = 'wm-shadow') => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: cls }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]

const G = 'url(#wg-valentine-kayak-0)'
const HULL = 'M1.5 12.5C5 8.75 19 8.75 22.5 12.5C19 16.25 5 16.25 1.5 12.5Z'
const COCKPIT = 'M9.25 12.5A2.75 1.6 0 1 0 14.75 12.5A2.75 1.6 0 1 0 9.25 12.5Z'
// the paddle: shaft through (12, 12.5), leaning; blades are ellipses along the shaft
const DIR = [0.819, -0.574], ANG = -35
const at = t => [r2(12 + DIR[0] * t), r2(12.5 + DIR[1] * t)]
const blade = t => {
  const [x0, y0] = at(t - 2.5), [x1, y1] = at(t + 2.5)
  return `M${x0} ${y0}A2.5 1.3 ${ANG} 1 0 ${x1} ${y1}A2.5 1.3 ${ANG} 1 0 ${x0} ${y0}Z`
}
const SHAFT = `M${at(-5.9).join(' ')}L${at(5.9).join(' ')}`
const BLADES = blade(-8) + blade(8)

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-kayak-0', 9, 9, 13, 16)]],
    rim(HULL),
    tubeRim(SHAFT, 1.1, 'wm-a'),
    rim(BLADES, 'wm-a'),
    heart(12.5, 5.25, 1.4),
    heart(18.5, 18.5, 1.05),
    ink(HULL, G),
    line('M3.5 12.5H8.75M15.25 12.5H20.5', C.ink, 0.45),
    shade('M20.6 13.4C17.5 15.3 6.5 15.3 3.4 13.4C7 15.75 17 15.75 20.6 13.4Z', 0.55),
    shine('M5 11.6C7.5 10.4 10.5 10.2 12.5 10.25'),
    ink(COCKPIT, C.c3),
    ['path', { d: 'M10.25 12.5A1.75 0.85 0 1 0 13.75 12.5A1.75 0.85 0 1 0 10.25 12.5Z', fill: C.ink, 'fill-opacity': 0.55, class: 'wm-k' }],
    ...tube(SHAFT, 1.1, C.c3, 'wm-a'),
    ink(BLADES, C.c2, 'wm-a'),
  ]
}

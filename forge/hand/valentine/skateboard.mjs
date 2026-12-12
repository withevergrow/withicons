// forge/hand/valentine/skateboard.mjs — a side-on skateboard: a thick rosy deck with kicked-up nose and tail, chocolate trucks and two small cream wheels (plate A, they spin); the generated thin line and big wheels read as glasses.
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

const G = 'url(#wg-valentine-skateboard-0)'
const DECK = 'M2.4 10.1Q2.3 9.3 3.05 9.25Q3.65 9.2 3.9 9.85Q4.5 11.75 6 11.75H18Q19.5 11.75 20.1 9.85Q20.35 9.2 20.95 9.25Q21.7 9.3 21.6 10.1Q21 14.25 18 14.25H6Q3 14.25 2.4 10.1Z'
const TRUCKS = 'M5.75 14.25H9.25L8.5 15.75H6.5Z M14.75 14.25H18.25L17.5 15.75H15.5Z'
const wheel = (cx, cy) => [
  ['circle', { cx, cy, r: 1.9, fill: C.c4, stroke: C.ink, 'stroke-width': 0.72, class: 'wm-a' }],
  ['circle', { cx, cy, r: 0.7, fill: C.c2, stroke: C.ink, 'stroke-width': 0.4, class: 'wm-a' }],
]

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-skateboard-0', 10, 9, 12, 15)]],
    rim(DECK),
    rim(TRUCKS),
    ['circle', { cx: 7.5, cy: 17.6, r: 1.9, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-a' }],
    ['circle', { cx: 16.5, cy: 17.6, r: 1.9, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-a' }],
    heart(12, 6, 1.5),
    heart(17.5, 3.75, 1.05),
    ink(TRUCKS, C.c3),
    ...wheel(7.5, 17.6),
    ...wheel(16.5, 17.6),
    ink(DECK, G),
    shade('M21.1 10.9Q20.3 13.85 18 13.85H6Q4.6 13.85 3.6 12.9Q4.7 13.4 6 13.4H18Q20.1 13.4 21.1 10.9Z', 0.5),
    shine('M6.5 12.6H14.5'),
    dot(16.25, 12.6),
  ]
}

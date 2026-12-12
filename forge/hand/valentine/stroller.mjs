// forge/hand/valentine/stroller.mjs — a rosy pram: quarter-round hood over a deep bassinet, a chocolate handle bar with a grip, and two cream spoked wheels on legs; the generated hood, basket and ball wheels merged into one blob.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const halo = (d, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', class: cls }]
const body = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, 'stroke-linejoin': 'round', class: cls }]
// a round tube: ink outline under a coloured core (w = visible core width)
const tubeHalo = (d, w, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': w + 1.82, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': w + 0.72, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': w - 0.72, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }],
]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const dot = (cx, cy, r = 0.4) => ['circle', { cx, cy, r, fill: C.shine, 'fill-opacity': 0.9, class: 'wm-shine' }]
const shade = (d, o = 0.5) => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: 'wm-shadow' }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]

const G = 'url(#wg-valentine-stroller-0)'
const HOOD = 'M3 10.25A7 7 0 0 1 10 3.25V10.25Z'
const TUB = 'M3 11.25H17C17 14.4 14.5 16.5 11 16.5H9C5.5 16.5 3 14.4 3 11.25Z'
const HANDLE = 'M16.25 11.75L19 5.25H21.25'
const LEGS = 'M7.5 16.25L6.5 19.25M12.5 16.25L14.5 19.25'
const wheel = (cx, cy) => [
  ['circle', { cx, cy, r: 2.35, fill: C.c4, stroke: C.ink, 'stroke-width': 0.72, class: 'wm-k' }],
  ['circle', { cx, cy, r: 1.7, fill: 'none', stroke: C.c2, 'stroke-width': 0.6, class: 'wm-k' }],
  ['path', { d: `M${cx - 1.4} ${cy}H${cx + 1.4}M${cx} ${cy - 1.4}V${cy + 1.4}`, fill: 'none', stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
  ['circle', { cx, cy, r: 0.55, fill: C.c2, stroke: C.ink, 'stroke-width': 0.4, class: 'wm-k' }],
]

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-stroller-0', 10, 3, 13, 16.5)]],
    tubeHalo(HANDLE, 1.3),
    tubeHalo(LEGS, 1),
    ['circle', { cx: 6.25, cy: 19.5, r: 2.35, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-k' }],
    ['circle', { cx: 14.75, cy: 19.5, r: 2.35, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-k' }],
    halo(TUB),
    halo(HOOD, 'wm-a'),
    heart(15, 4.5, 1.4),
    ...tube(HANDLE, 1.3, C.c3),
    ...tube(LEGS, 1, C.c3),
    ...wheel(6.25, 19.5),
    ...wheel(14.75, 19.5),
    body(TUB, G),
    shade('M16.6 11.65C16.3 14.3 14 16.1 11 16.1H9C8 16.1 7.1 15.9 6.3 15.6C7.1 15.75 8 15.7 9 15.7H11C13.8 15.7 15.8 14.3 16.6 11.65Z'),
    shine('M4.3 12.2C4.6 13.4 5.3 14.3 6.3 14.9'),
    body(HOOD, C.c2, 'wm-a'),
    ['path', { d: 'M10 3.25L4.9 8.35M10 3.25V10.25', fill: 'none', stroke: C.c4, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-a' }],
    shine('M4.5 8.2C5 6.5 6.3 5.1 8 4.4', 'wm-a wm-shine'),
  ]
}

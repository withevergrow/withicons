// forge/hand/valentine/hockey.mjs — a hockey stick: a slim chocolate shaft with a cream grip leaning in from the top right, a distinct rosy L-blade with tape stripes, and a round puck sliding off to the right (plate A); the generated one read as a golf club.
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

const G = 'url(#wg-valentine-hockey-0)'
const SHAFT = 'M16.75 2.75L9.4 16.4'
const GRIP = 'M16.75 2.75L15.6 4.9'
const BLADE = 'M8.4 15.6L10.6 16.8L9.1 19.6Q8.4 20.9 6.9 20.9H3.25Q2.25 20.9 2.25 19.9V19.4Q2.25 18.4 3.25 18.4H6.6Q6.95 18.4 7.1 18.05Z'
const PUCK = 'M14.5 18.25V19.75A3 1.2 0 0 0 20.5 19.75V18.25A3 1.2 0 0 0 14.5 18.25Z'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-hockey-0', 4, 16, 8, 21)]],
    tubeRim(SHAFT, 1.5),
    rim(BLADE),
    rim(PUCK, 'wm-a'),
    heart(6.5, 6.5, 1.5),
    heart(20.25, 11, 1.05),
    ...tube(SHAFT, 1.5, C.c3),
    ...tube(GRIP, 1.5, C.c4),
    ink(BLADE, G),
    line('M4.6 18.6V20.7M6.1 18.6V20.7', C.c4, 0.55),
    shine('M3.2 19.1H3.6'),
    // puck
    ink(PUCK, C.ink, 'wm-a'),
    ['ellipse', { cx: 17.5, cy: 18.25, rx: 3, ry: 1.2, fill: C.c2, stroke: C.ink, 'stroke-width': 0.6, class: 'wm-a' }],
    shine('M15.6 18.05Q16.2 17.5 17.4 17.45', 'wm-a wm-shine'),
  ]
}

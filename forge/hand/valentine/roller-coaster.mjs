// forge/hand/valentine/roller-coaster.mjs — a bold rosy coaster track over one tall hill and into a round loop, three short chocolate supports and a little red car with cream wheels on the hilltop (plate S, it rolls); the generated loose strokes were a tangle.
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

const G = 'url(#wg-valentine-roller-coaster-0)'
const TRACK = 'M1.75 19.5C4.75 19.5 3.25 10.5 7.25 10.5C11.25 10.5 9.75 18.25 13 18.25H22.25'
const LOOP = 'M12.75 13.75A4.5 4.5 0 1 0 21.75 13.75A4.5 4.5 0 1 0 12.75 13.75Z'
const POSTS = 'M3.5 16.5V21.25M10.75 16V21.25M17.25 18.75V21.25'
const CAR = 'M4.75 6.75Q4.75 5.75 5.75 5.75H8.25Q9.75 5.75 9.75 7.25V7.75Q9.75 8.5 9 8.5H5.5Q4.75 8.5 4.75 7.75Z'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-roller-coaster-0', 6, 6, 14, 22)]],
    tubeRim(POSTS, 1),
    tubeRim(TRACK, 1.9),
    tubeRim(LOOP, 1.9),
    rim(CAR, 'wm-s'),
    heart(17.25, 13.75, 1.3),
    heart(12.5, 5.5, 1.2),
    ...tube(POSTS, 1, C.c3),
    ...tube(LOOP, 1.9, G),
    ...tube(TRACK, 1.9, G),
    // car on the hilltop
    ink(CAR, C.c2, 'wm-s'),
    shine('M5.75 6.75H7.5', 'wm-s wm-shine'),
    ['circle', { cx: 6, cy: 8.75, r: 0.75, fill: C.c4, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-s' }],
    ['circle', { cx: 8.5, cy: 8.75, r: 0.75, fill: C.c4, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-s' }],
  ]
}

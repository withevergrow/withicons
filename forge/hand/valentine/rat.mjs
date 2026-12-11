// forge/hand/valentine/rat.mjs — a side-on rat facing right: a long rosy body tapering to a pointed snout with a red nose, a round ear with a pink lining, a dot eye with blush, whiskers, two little feet and a long curling tail; the generated one read as a slipper.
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

const G = 'url(#wg-valentine-rat-0)'
const BODY = 'M5.75 17.75C3.6 17.75 3.3 14.6 4.6 12.6C6 10.4 8.6 9.25 11.25 9.25C14.25 9.25 16.25 10.75 18.25 12.75L21 15.5C21.6 16.1 21.3 17.75 20.4 17.75Z'
const TAIL = 'M4.75 16.75C2.5 17 1.9 19.4 3.4 20.6C4.9 21.7 7.5 21.25 9.75 20.6'
const FEET = 'M7.5 17.5V19M14.5 17.5V19'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-rat-0', 9, 9, 12, 18)]],
    tubeRim(TAIL, 1),
    tubeRim(FEET, 1.5),
    ['circle', { cx: 13.75, cy: 9.25, r: 2.6, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-k' }],
    rim(BODY),
    heart(5.5, 5.5, 1.5),
    heart(20.5, 9.5, 1.05),
    ...tube(TAIL, 1, C.c1, 'wm-a'),
    ...tube(FEET, 1.5, C.c1),
    // ear behind the head
    ['circle', { cx: 13.75, cy: 9.25, r: 2.6, fill: C.c1, stroke: C.ink, 'stroke-width': 0.72, class: 'wm-k' }],
    ['circle', { cx: 13.75, cy: 9.25, r: 1.5, fill: C.edge, class: 'wm-k' }],
    ink(BODY, G),
    // ear front edge over the body, so the ear sits on the head
    ['path', { d: 'M11.5 10.3A2.6 2.6 0 0 1 16.2 8.4', fill: 'none', stroke: C.ink, 'stroke-width': 0.72, 'stroke-linecap': 'round', class: 'wm-k' }],
    shade('M20.7 16.2Q20.6 17.35 20.1 17.35H6.6Q11 17 20.7 16.2Z', 0.5),
    shine('M5.4 13.4Q6.6 11.2 9.2 10.3'),
    // face
    ['circle', { cx: 17.1, cy: 12.9, r: 0.72, fill: C.ink, class: 'wm-a' }],
    ['circle', { cx: 17.35, cy: 12.6, r: 0.26, fill: C.shine, class: 'wm-a' }],
    ['ellipse', { cx: 17.6, cy: 15, rx: 0.8, ry: 0.5, fill: C.edge, 'fill-opacity': 0.85, class: 'wm-a' }],
    ['circle', { cx: 21.05, cy: 16, r: 0.75, fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-a' }],
    line('M19.6 14.4L21.9 13.3M19.9 15.1L22.4 14.9', C.ink, 0.45, 'wm-a'),
  ]
}

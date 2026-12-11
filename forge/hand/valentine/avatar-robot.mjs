// forge/hand/valentine/avatar-robot.mjs — a friendly rosy robot head: rounded dome, antenna with a heart-red bulb, chocolate ear bolts and a cream face plate with two eyes, blush and a smile; the generated squashed grill face read as a server.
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

const G = 'url(#wg-valentine-avatar-robot-0)'
const HEAD = 'M8.5 7H15.5A4.5 4.5 0 0 1 20 11.5V16A4.5 4.5 0 0 1 15.5 20.5H8.5A4.5 4.5 0 0 1 4 16V11.5A4.5 4.5 0 0 1 8.5 7Z'
const FACE = 'M9 9.5H15A2.5 2.5 0 0 1 17.5 12V15.5A2.5 2.5 0 0 1 15 18H9A2.5 2.5 0 0 1 6.5 15.5V12A2.5 2.5 0 0 1 9 9.5Z'
const EARS = 'M2.75 11.75H4V15.75H2.75A0.75 0.75 0 0 1 2 15V12.5A0.75 0.75 0 0 1 2.75 11.75Z M20 11.75H21.25A0.75 0.75 0 0 1 22 12.5V15A0.75 0.75 0 0 1 21.25 15.75H20Z'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-avatar-robot-0', 10, 7, 14, 20.5)]],
    tubeHalo('M12 7V4.5', 1.2),
    ['circle', { cx: 12, cy: 3.25, r: 1.6, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-k' }],
    halo(EARS),
    halo(HEAD),
    heart(19.5, 3.75, 1.4),
    ...tube('M12 7V4.5', 1.2, C.c3),
    ['circle', { cx: 12, cy: 3.25, r: 1.6, fill: C.c2, stroke: C.ink, 'stroke-width': 0.72, class: 'wm-k' }],
    ['circle', { cx: 11.5, cy: 2.75, r: 0.4, fill: C.shine, 'fill-opacity': 0.9, class: 'wm-shine' }],
    body(EARS, C.c3),
    body(HEAD, G),
    shade('M19.6 13.5V16A4.1 4.1 0 0 1 15.5 20.1H9.5C13.5 19.6 18.4 19.2 18.9 15.4V13.5Z', 0.45),
    shine('M5.2 13V11.5A3.3 3.3 0 0 1 7.6 8.3'),
    // face plate (plate A)
    body(FACE, C.c4, 'wm-a', 0.65),
    ['circle', { cx: 9.75, cy: 12.75, r: 1.25, fill: C.ink, class: 'wm-a' }],
    ['circle', { cx: 14.25, cy: 12.75, r: 1.25, fill: C.ink, class: 'wm-a' }],
    ['circle', { cx: 9.35, cy: 12.35, r: 0.4, fill: C.shine, class: 'wm-shine' }],
    ['circle', { cx: 13.85, cy: 12.35, r: 0.4, fill: C.shine, class: 'wm-shine' }],
    ['ellipse', { cx: 8.3, cy: 15.1, rx: 0.8, ry: 0.5, fill: C.edge, 'fill-opacity': 0.85, class: 'wm-a' }],
    ['ellipse', { cx: 15.7, cy: 15.1, rx: 0.8, ry: 0.5, fill: C.edge, 'fill-opacity': 0.85, class: 'wm-a' }],
    ['path', { d: 'M10.5 15.25C11.25 16.25 12.75 16.25 13.5 15.25', fill: 'none', stroke: C.ink, 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-a' }],
  ]
}

// forge/hand/valentine/dholak.mjs — a dholak lying on its side: a golden wood barrel with pink drumheads on both ends,
// thin red rope zig-zags tied between two cream hoops (plate A); the generated muddy brown barrel looked flat and tangled.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const rim = (d, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: cls }]
const ink = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, ...LJ, class: cls }]
// a round tube: cream halo, ink outline, coloured core (w = visible width)
const tubeRim = (d, w, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': w + 1.82, ...LJ, class: cls }]
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': w + 0.72, ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': w - 0.72, ...LJ, class: cls }],
]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const shade = (d, cls = 'wm-shadow') => ['path', { d, fill: 'none', stroke: C.shadow, 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: cls }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]
const G = 'url(#wg-valentine-dholak-0)'
const BODY = 'M5 7C9.6 6 14.4 6 19 7C20.4 9.8 20.4 14.2 19 17C14.4 18 9.6 18 5 17C3.6 14.2 3.6 9.8 5 7Z'
const LHEAD = 'M3.25 7.25A1.7 4.75 0 1 0 3.25 16.75A1.7 4.75 0 1 0 3.25 7.25Z'
const RHEAD = 'M20.75 7.25A1.7 4.75 0 1 1 20.75 16.75A1.7 4.75 0 1 1 20.75 7.25Z'
const HOOPS = 'M6.6 6.7C6 10.2 6 13.8 6.6 17.3M17.4 6.7C18 10.2 18 13.8 17.4 17.3'
const ROPE = 'M6.4 7.6L8.27 16.5L10.13 7.4L12 16.6L13.87 7.4L15.73 16.5L17.6 7.6'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-dholak-0', 11, 6.5, 13, 17.5, C.tint, C.c3)]],
    rim(BODY), rim(LHEAD), rim(RHEAD),
    heart(19.75, 3.5, 1.3),
    ink(BODY, G),
    shade('M18.5 13.8C18.3 15 17.9 15.9 17.3 16.3'),
    shine('M7.6 8.1C8.6 7.75 9.4 7.6 10.2 7.5'),
    ['path', { d: HOOPS, fill: 'none', stroke: C.c4, 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: ROPE, fill: 'none', stroke: C.c2, 'stroke-width': 0.75, ...LJ, class: 'wm-a' }],
    ink(LHEAD, C.c1), ink(RHEAD, C.c1),
    ['path', { d: 'M2.55 9.9C2.45 10.8 2.45 11.7 2.55 12.5', fill: 'none', stroke: C.shine, 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}

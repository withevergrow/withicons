// forge/hand/valentine/dental-chair.mjs — a rosy reclined dental chair (headrest, back, seat, leg rest) on a pedestal, an overhead lamp on its arm and a cream tooth badge; the generated one read as a recliner or crane.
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

const G = 'url(#wg-valentine-dental-chair-0)'
const CHAIR = 'M6.25 7.5L9.25 15H14.25L19.75 17.75'
const BASE = 'M7.5 21.5H17.5'
const POST = 'M12.5 15.5V21'
const ARM = 'M10.5 2.5H15.5L18 6'
const LAMP = 'M15.75 7.25A3 3 0 0 1 21 5.25Z'
const TOOTH = 'M3.6 2.5C4.4 2.5 4.6 2.9 5.25 2.9C5.9 2.9 6.1 2.5 6.9 2.5C8.1 2.5 8.6 3.6 8.3 5C8.05 6.1 7.6 6.75 7.45 7.7C7.3 8.6 6.7 8.9 6.35 8.2C6.1 7.7 6 6.9 5.25 6.9C4.5 6.9 4.4 7.7 4.15 8.2C3.8 8.9 3.2 8.6 3.05 7.7C2.9 6.75 2.45 6.1 2.2 5C1.9 3.6 2.4 2.5 3.6 2.5Z'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-dental-chair-0', 10, 6, 14, 20)]],
    tubeHalo(BASE, 1.6),
    tubeHalo(POST, 2),
    tubeHalo(CHAIR, 3),
        tubeHalo(ARM, 1.1, 'wm-a'),
    halo(LAMP, 'wm-a'),
    halo(TOOTH, 'wm-s'),
    ...tube(BASE, 1.6, C.c3),
    ...tube(POST, 2, C.c3),
    ...tube(CHAIR, 3, G),
    shine('M7.75 11.1L9 14.2'),
    ['path', { d: 'M6.25 7.5L6.95 9.25', fill: 'none', stroke: C.c4, 'stroke-width': 2.28, 'stroke-linecap': 'round', class: 'wm-k' }],
    // overhead lamp (plate A)
    ...tube(ARM, 1.1, C.c3, 'wm-a'),
    body(LAMP, C.c2, 'wm-a'),
    ['path', { d: 'M17 8.1L19.75 6.55', fill: 'none', stroke: C.tint, 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-a' }],
    // tooth badge
    body(TOOTH, C.c4, 'wm-s', 0.65),
    heart(17.5, 12.25, 1.2),
  ]
}

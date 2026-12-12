// forge/hand/valentine/drumstick.mjs — a roast chicken drumstick: a glossy golden-pink meat head at the upper right and a
// light cream bone with two round knobs at the lower left; the generated one merged bone and meat into a dark lump under a heart.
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
const G = 'url(#wg-valentine-drumstick-0)'
const MEAT = 'M8.8 16.2C7.4 13 8 8.4 11 5.8C14 3.2 18.6 3.2 20.5 6.3C22.3 9.3 20.8 13.4 17.2 15.3C14.5 16.7 11.2 17.3 8.8 16.2Z'
const SHAFT = 'M10.2 14.8L5.6 19.4'
const KNOBS = 'M3.05 18.9A1.45 1.45 0 1 0 5.95 18.9A1.45 1.45 0 1 0 3.05 18.9Z M5.1 20.95A1.45 1.45 0 1 0 8 20.95A1.45 1.45 0 1 0 5.1 20.95Z'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-drumstick-0', 12, 4, 16, 16.5, C.tint, C.c1)]],
    tubeRim(SHAFT, 2.1), rim(KNOBS), rim(MEAT),
    heart(4.75, 5.5, 1.3),
    ink(KNOBS, C.c4),
    ...tube(SHAFT, 2.1, C.c4),
    ink(MEAT, G),
    ['path', { d: 'M20.1 9.4C19.9 11.6 18.6 13.4 16.6 14.5C14.9 15.4 12.8 15.9 11 15.8', fill: 'none', stroke: C.shadow, 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.45, class: 'wm-shadow' }],
    shine('M10.1 10.4C10.5 8.9 11.3 7.6 12.6 6.6C13.4 6 14.3 5.6 15.2 5.4'),
    ['circle', { cx: 10.05, cy: 12.2, r: 0.45, fill: C.shine, 'fill-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M4.05 18.5A0.8 0.8 0 0 1 4.6 17.95', fill: 'none', stroke: C.shine, 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}

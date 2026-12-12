// forge/hand/valentine/gallery-horizontal.mjs — a carousel: a rosy photo card (hills and a gold sun) in front, the
// rounded edges of the neighbouring cards peeking out at both sides (plate A) and three pager dots below.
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
const G = 'url(#wg-valentine-gallery-horizontal-0)'
const CARD = 'M8.25 3H15.75A2 2 0 0 1 17.75 5V15A2 2 0 0 1 15.75 17H8.25A2 2 0 0 1 6.25 15V5A2 2 0 0 1 8.25 3Z'
const LEFT = 'M2 6.5A1.75 1.75 0 0 1 3.75 4.75H7V15.25H3.75A1.75 1.75 0 0 1 2 13.5Z'
const RIGHT = 'M22 6.5A1.75 1.75 0 0 0 20.25 4.75H17V15.25H20.25A1.75 1.75 0 0 0 22 13.5Z'
const HILLS = 'M6.6 14.2L10 10.4L12.4 12.8L13.9 11.4L17.4 14.6V15A1.65 1.65 0 0 1 15.75 16.65H8.25A1.65 1.65 0 0 1 6.6 15Z'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-gallery-horizontal-0', 10, 3, 13, 17)]],
    rim(LEFT, 'wm-a'), rim(RIGHT, 'wm-a'),
    ['circle', { cx: 8.5, cy: 20.5, r: 0.85, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-k' }],
    ['circle', { cx: 12, cy: 20.5, r: 1.15, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-k' }],
    ['circle', { cx: 15.5, cy: 20.5, r: 0.85, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-k' }],
    ink(LEFT, C.edge, 'wm-a'), ink(RIGHT, C.edge, 'wm-a'),
    ['path', { d: 'M3 7.2V9', fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-a' }],
    ['path', { d: 'M21 11V12.8', fill: 'none', stroke: C.shadow, 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-a' }],
    rim(CARD),
    ink(CARD, G),
    ['path', { d: HILLS, fill: C.c2, stroke: C.ink, 'stroke-width': 0.55, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['circle', { cx: 13.9, cy: 7.1, r: 1.55, fill: C.tint, stroke: C.ink, 'stroke-width': 0.55, class: 'wm-k' }],
    shine('M7.6 7.4V5.6A1.1 1.1 0 0 1 8.7 4.5'),
    ['circle', { cx: 8.5, cy: 20.5, r: 0.85, fill: C.edge, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-k' }],
    ['circle', { cx: 12, cy: 20.5, r: 1.15, fill: C.c2, stroke: C.ink, 'stroke-width': 0.55, class: 'wm-k' }],
    ['circle', { cx: 15.5, cy: 20.5, r: 0.85, fill: C.edge, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-k' }],
  ]
}

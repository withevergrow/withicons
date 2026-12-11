// forge/hand/valentine/package-search.mjs — find a parcel: an isometric box in three rosy tones (light lid, pink left face,
// deep right face) with a cream tape strip, and a magnifier badge at the lower right (plate S); the generated one was a
// cluttered brown box with the lens overlapping its faces.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const halo = (d, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: cls }]
const body = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, 'stroke-linejoin': 'round', class: cls }]
const tubeHalo = (d, w, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': w + 1.82, ...LJ, class: cls }]
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': w + 0.72, ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': w - 0.72, ...LJ, class: cls }],
]
const line = (d, w = 0.6, color = C.ink, cls = 'wm-k', o = 1) => ['path', { d, fill: 'none', stroke: color, 'stroke-width': w, ...LJ, 'stroke-opacity': o, class: cls }]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const dot = (cx, cy, r = 0.4, cls = 'wm-shine') => ['circle', { cx, cy, r, fill: C.shine, 'fill-opacity': 0.9, class: cls }]
const shade = (d, o = 0.5, cls = 'wm-shadow') => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: cls }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]
const r2 = v => Math.round(v * 100) / 100
const circ = (cx, cy, r) => `M${r2(cx - r)} ${cy}a${r} ${r} 0 1 0 ${r2(2 * r)} 0a${r} ${r} 0 1 0 ${r2(-2 * r)} 0Z`
const BOX = 'M10.5 2.5L17.5 6.3V14.5L10.5 18.3L3.5 14.5V6.3Z'
const TOP = 'M10.5 2.5L17.5 6.3L10.5 10.1L3.5 6.3Z'
const LEFT = 'M3.5 6.3L10.5 10.1V18.3L3.5 14.5Z'
const RIGHT = 'M17.5 6.3V14.5L10.5 18.3V10.1Z'
const TAPE = 'M6.2 4.85L7.8 3.95L14.8 7.75L13.2 8.65Z'
const LENS = circ(16.3, 16.3, 3.1)
const HANDLE = 'M18.6 18.6L21 21'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-package-search-0', 5, 7, 9, 17)]],
    halo(BOX),
    body(TOP, C.c1, 'wm-k', 0.6),
    body(LEFT, 'url(#wg-valentine-package-search-0)', 'wm-k', 0.6),
    body(RIGHT, C.c2, 'wm-k', 0.6),
    ['path', { d: 'M17.1 7V14.25L10.9 17.6V16.9L16.6 13.8V7.3Z', fill: C.shadow, 'fill-opacity': 0.5, class: 'wm-shadow' }],
    body(TAPE, C.c4, 'wm-k', 0.5),
    line('M13.2 8.65V11.4', 1.2, C.c4, 'wm-k'),
    body(BOX, 'none'),
    shine('M4.6 8V13.6'),
    line('M7.4 5.9L10.3 4.3', 0.6, C.shine, 'wm-shine', 0.8),
    // the magnifier badge (plate S)
    ['path', { d: LENS, fill: C.c4, stroke: C.c4, 'stroke-width': 3.6, class: 'wm-s' }],
    ['path', { d: HANDLE, fill: 'none', stroke: C.c4, 'stroke-width': 3.8, ...LJ, class: 'wm-s' }],
    ...tube(HANDLE, 1.6, C.c3, 'wm-s'),
    ['path', { d: LENS, fill: C.c4, stroke: C.ink, 'stroke-width': 2.4, class: 'wm-s' }],
    ['path', { d: LENS, fill: 'none', stroke: C.c2, 'stroke-width': 1, class: 'wm-s' }],
    line('M14.7 15.7A1.7 1.7 0 0 1 15.9 14.6', 0.6, C.c1, 'wm-s', 0.9),
  ]
}

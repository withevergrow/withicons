// forge/hand/valentine/key-square.mjs — a key on a tile: a rosy rounded tile with a gold key laid across it on the diagonal
// (round bow with a hole, two teeth); the generated yellow-orange tile clashed with its pink siblings.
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
const G = 'url(#wg-valentine-key-square-0)'
const TILE = 'M6.5 3H17.5A3.5 3.5 0 0 1 21 6.5V17.5A3.5 3.5 0 0 1 17.5 21H6.5A3.5 3.5 0 0 1 3 17.5V6.5A3.5 3.5 0 0 1 6.5 3Z'
const SHAFT = 'M10.6 13.4L16.9 7.1M16.9 7.1L18.2 8.4M14.5 9.5L15.8 10.8'
const BOW = circ(8.9, 15.1, 2.75)

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-key-square-0', 10, 3, 14, 21)]],
    halo(TILE),
    body(TILE, G),
    shade('M20.6 13.5V17.5A3.1 3.1 0 0 1 17.5 20.6H9.5V20.1H17.4A2.7 2.7 0 0 0 20.1 17.4V13.5Z', 0.5),
    shine('M4.4 10.5V6.6A2.2 2.2 0 0 1 6.6 4.4H9.5'),
    // the gold key (plate A)
    ['path', { d: SHAFT, fill: 'none', stroke: C.c4, 'stroke-width': 3.3, ...LJ, class: 'wm-a' }],
    ['path', { d: BOW, fill: 'none', stroke: C.c4, 'stroke-width': 1.3, class: 'wm-a' }],
    ...tube(SHAFT, 1.75, C.tint, 'wm-a'),
    body(BOW, C.tint, 'wm-a'),
    ['circle', { cx: 8.9, cy: 15.1, r: 0.95, fill: C.c2, stroke: C.ink, 'stroke-width': 0.55, class: 'wm-a' }],
    line('M7.1 14.4A1.9 1.9 0 0 1 8.2 13.25', 0.55, C.shine, 'wm-shine', 0.9),
    line('M12.6 10.6L14.6 8.6', 0.45, C.shine, 'wm-shine', 0.85),
  ]
}

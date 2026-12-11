// forge/hand/valentine/chili.mjs — a hot chili: one smooth glossy red pepper sweeping down from a green cap and curly
// stem at the upper left to a fine upturned tip at the lower right; the generated pod was pinched and lumpy.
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
const G = 'url(#wg-valentine-chili-0)'
const POD = 'M5 7.6C4.4 13.6 8.6 19.4 15.4 20.6C17.9 21 20.2 20.6 21.6 19C20.2 19.2 18.4 18.9 16.8 18C12.2 15.6 10.2 11.7 10.2 7.8C8.6 6.5 6.6 6.4 5 7.6Z'
const CAP = 'M4.1 8.3C3.8 6.3 5.4 5 7.5 5.2C9.5 5.4 11.1 6.5 11 8.3C10 7.7 9 7.9 8.1 8.7C7 7.9 5.6 7.8 4.1 8.3Z'
const STEM = 'M7.6 5.6C7.6 4.2 8.2 3 9.6 2.6'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-chili-0', 7, 6, 14, 21, C.c2, C.shadow)]],
    halo(POD), halo(CAP, 'wm-a'), tubeHalo(STEM, 1.3, 'wm-a'),
    heart(18.6, 6.4, 1.5),
    body(POD, G),
    ['path', { d: 'M20.1 19.95C18.6 20.35 16.9 20.3 15.3 20C10.4 19.1 6.9 15.7 5.75 11.4C7.4 15.3 10.6 18.2 15.1 19.2C16.9 19.6 18.6 19.8 20.1 19.95Z', fill: C.shadow, 'fill-opacity': 0.45, class: 'wm-shadow' }],
    shine('M6.3 10C6.6 13 8.4 15.6 10.6 17.1'),
    dot(12.3, 18.1, 0.42),
    ...tube(STEM, 1.3, C.accent, 'wm-a'),
    body(CAP, C.accent, 'wm-a'),
    line('M5.4 6.9C6 6.4 6.8 6.2 7.6 6.3', 0.55, C.shine, 'wm-shine', 0.8),
  ]
}

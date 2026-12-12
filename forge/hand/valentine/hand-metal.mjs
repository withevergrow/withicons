// forge/hand/valentine/hand-metal.mjs — the rock-on horns: a rosy hand with the index and pinky raised, the middle and ring
// fingers folded into the palm as two knuckle pads and the thumb laid across them; the generated V read as a peace sign.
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
const G = 'url(#wg-valentine-hand-metal-0)'
const INDEX = 'M5.2 12.5V4.2A1.7 1.7 0 0 1 8.6 4.2V12.5Z'
const PINKY = 'M15.6 12.5V6.5A1.5 1.5 0 0 1 18.6 6.5V12.5Z'
const PALM = 'M5 11H18.8V16.6A4.9 4.9 0 0 1 13.9 21.5H9.9A4.9 4.9 0 0 1 5 16.6Z'
const FOLD = 'M8.6 14.6V11.35A1.75 1.75 0 0 1 12.1 11.35V14.6Z M12.1 14.6V11.35A1.75 1.75 0 0 1 15.6 11.35V14.6Z'
const THUMB = 'M3.8 15.3C3.8 14 4.9 13.3 6.1 13.5L14.2 14.5C15.7 14.7 15.9 16.8 14.4 17.1L6.5 18.3C5 18.5 3.8 17.2 3.8 15.3Z'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-hand-metal-0', 10, 2.7, 14, 21.5)]],
    halo(INDEX), halo(PINKY), halo(PALM), halo(THUMB),
    heart(12.1, 5.7, 1.5),
    body(INDEX, G), body(PINKY, G),
    body(PALM, G),
    shade('M18.4 11.8V16.6A4.5 4.5 0 0 1 13.9 21.1H11.5V20.6H13.8A4.1 4.1 0 0 0 17.9 16.5V11.8Z', 0.5),
    body(FOLD, G, 'wm-k', 0.66),
    dot(9.75, 11.1, 0.4), dot(13.25, 11.1, 0.4),
    body(THUMB, G),
    line('M6 15L9.2 15.4', 0.7, C.shine, 'wm-shine', 0.9),
    shine('M6.3 10.6V4.4'),
    dot(16.55, 6.85, 0.38),
    line('M7.6 19.3C8.8 20.1 10 20.3 11.2 20.2', 0.5, C.ink, 'wm-k', 0.45),
  ]
}

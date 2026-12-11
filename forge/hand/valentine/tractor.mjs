// forge/hand/valentine/tractor.mjs — a side-view farm tractor: tall rosy cab with a cream window, a long hood with a chocolate exhaust puffing a heart, a big rear wheel with a cream hub and a small front wheel; the generated blob had no clear cab or hubs.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const halo = (d, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: cls }]
const body = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, 'stroke-linejoin': 'round', class: cls }]
// a round tube: ink outline under a coloured core (w = visible core width)
const tubeHalo = (d, w, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': w + 1.82, ...LJ, class: cls }]
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': w + 0.72, ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': w - 0.72, ...LJ, class: cls }],
]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const dot = (cx, cy, r = 0.4, cls = 'wm-shine') => ['circle', { cx, cy, r, fill: C.shine, 'fill-opacity': 0.9, class: cls }]
const shade = (d, o = 0.5, cls = 'wm-shadow') => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: cls }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]
const r2 = v => Math.round(v * 100) / 100

const G = 'url(#wg-valentine-tractor-0)'
const BODY = 'M5 3H10.5A1.25 1.25 0 0 1 11.75 4.25V9H19.5A1.5 1.5 0 0 1 21 10.5V14.5A1.25 1.25 0 0 1 19.75 15.75H4.5A1.5 1.5 0 0 1 3 14.25V5A2 2 0 0 1 5 3Z'
const WIN = 'M5.75 5H9A.75 .75 0 0 1 9.75 5.75V9.25A.75 .75 0 0 1 9 10H5.75A.75 .75 0 0 1 5 9.25V5.75A.75 .75 0 0 1 5.75 5Z'
const PIPE = 'M16.25 9V5'
const RW = [7.5, 16.25, 5], FW = [18.25, 18.75, 2.75]
const wheel = ([x, y, r], hub) => [
  ['circle', { cx: x, cy: y, r, fill: C.c3, stroke: C.ink, 'stroke-width': 0.72, class: 'wm-k' }],
  ['path', { d: `M${x + r - 0.55} ${y + 0.3}A${r - 0.6} ${r - 0.6} 0 0 1 ${x - 0.3} ${y + r - 0.55}`, fill: 'none', stroke: C.ink, 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-shadow' }],
  ['circle', { cx: x, cy: y, r: hub, fill: C.c4, stroke: C.ink, 'stroke-width': 0.6, class: 'wm-k' }],
  ['circle', { cx: x, cy: y, r: r2(hub * 0.45), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
]

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-tractor-0', 8, 3, 13, 15.75)]],
    tubeHalo(PIPE, 1.3),
    halo(BODY),
    ['circle', { cx: RW[0], cy: RW[1], r: RW[2], fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-k' }],
    ['circle', { cx: FW[0], cy: FW[1], r: FW[2], fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-k' }],
    heart(18.25, 2.75, 1.45),
    ...tube(PIPE, 1.3, C.c3),
    body(BODY, G),
    shade('M20.6 10.6V14.5A.9 .9 0 0 1 19.75 15.35H13.5V14.9H19.6C20.1 14.9 20.2 14.6 20.2 14.2V10.6Z', 0.55),
    body(WIN, C.c4, 'wm-k', 0.6),
    ['path', { d: 'M6.1 8.6L8.4 6.3', fill: 'none', stroke: C.edge, 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M19.1 10.75V13.25M17.6 10.75V13.25', fill: 'none', stroke: C.ink, 'stroke-width': 0.55, 'stroke-linecap': 'round', 'stroke-opacity': 0.7, class: 'wm-k' }],
    ['circle', { cx: 15.6, cy: 12.75, r: 0.9, fill: C.tint, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
    shine('M4.1 11V5.2C4.1 4.6 4.5 4.1 5.1 4.1'),
    shine('M12.75 10.1H15'),
    ...wheel(RW, 2.2),
    ...wheel(FW, 1.15),
  ]
}

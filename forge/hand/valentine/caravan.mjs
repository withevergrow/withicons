// forge/hand/valentine/caravan.mjs — a touring caravan in profile: a long rosy body with a rounded nose, a cream door at the
// back, a cream window, a cream waist stripe, one chocolate wheel and a tow hitch at the front; the generated rounded blob
// had its wheel mid-body and a stub hitch.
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
const G = 'url(#wg-valentine-caravan-0)'
const BODY = 'M3.5 5H14.5C17.5 5 19.5 7.6 19.5 11V15.5A1.5 1.5 0 0 1 18 17H3A1.5 1.5 0 0 1 1.5 15.5V7A2 2 0 0 1 3.5 5Z'
const DOOR = 'M4 7.6H6.4A0.6 0.6 0 0 1 7 8.2V17H3.4V8.2A0.6 0.6 0 0 1 4 7.6Z'
const WIN = 'M10.2 7.4H15.2A2.3 2.3 0 0 1 17.4 9.6V10.4A0.6 0.6 0 0 1 16.8 11H10.2A0.6 0.6 0 0 1 9.6 10.4V8A0.6 0.6 0 0 1 10.2 7.4Z'
const HITCH = 'M19.5 15.2H22'
const WHEEL = [12.2, 17.6, 2.4]

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-caravan-0', 9, 5, 12, 17)]],
    tubeHalo(HITCH, 1.1), halo(BODY), halo(circ(WHEEL[0], WHEEL[1], WHEEL[2])),
    heart(21.3, 4.2, 1.3),
    ...tube(HITCH, 1.1, C.c3),
    ['circle', { cx: 22.1, cy: 15.2, r: 0.75, fill: C.c3, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-k' }],
    body(BODY, G),
    shade('M19.1 12V15.5A1.1 1.1 0 0 1 18 16.6H8V16.1H17.9A0.7 0.7 0 0 0 18.6 15.4V12Z', 0.5),
    line('M7 13.1H19.45', 0.9, C.c4, 'wm-k'),
    body(DOOR, C.c4, 'wm-k', 0.6),
    ['circle', { cx: 6.2, cy: 12.6, r: 0.35, fill: C.ink, class: 'wm-k' }],
    body(WIN, C.c4, 'wm-k', 0.6),
    line('M11 10.2L12.8 8.3M13.2 10.2L14.2 9.1', 0.6, C.edge, 'wm-k'),
    shine('M2.6 13V7.3A1.2 1.2 0 0 1 3.7 6.1'),
    line('M8.6 6.1H12.8', 0.55, C.shine, 'wm-shine', 0.8),
    ['circle', { cx: WHEEL[0], cy: WHEEL[1], r: WHEEL[2], fill: C.c3, stroke: C.ink, 'stroke-width': 0.72, class: 'wm-k' }],
    ['circle', { cx: WHEEL[0], cy: WHEEL[1], r: 1, fill: C.c4, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-k' }],
  ]
}

// forge/hand/valentine/cable-car.mjs — a cable car: a thin tilted cable with a chocolate trolley, a slim hanger and a rosy
// cabin with a red roof cap and two cream windows; the generated one hung from a heavy brown bar with a windowless box.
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
const G = 'url(#wg-valentine-cable-car-0)'
const CABLE = 'M1.5 5.3L22.5 2.3'
const TROLLEY = 'M10 3.95L14 3.38V4.5A0.9 0.9 0 0 1 13.1 5.4H10.9A0.9 0.9 0 0 1 10 4.5Z'
const HANGER = 'M12 5.4V8.6'
const CAB = 'M7.5 8.6H16.5A2.5 2.5 0 0 1 19 11.1V18.5A2 2 0 0 1 17 20.5H7A2 2 0 0 1 5 18.5V11.1A2.5 2.5 0 0 1 7.5 8.6Z'
const ROOF = 'M7.5 8.6H16.5A2.5 2.5 0 0 1 18.95 10.6H5.05A2.5 2.5 0 0 1 7.5 8.6Z'
const win = x => `M${r2(x + 0.7)} 12H${r2(x + 3.8)}A0.7 0.7 0 0 1 ${r2(x + 4.5)} 12.7V15.6A0.7 0.7 0 0 1 ${r2(x + 3.8)} 16.3H${r2(x + 0.7)}A0.7 0.7 0 0 1 ${x} 15.6V12.7A0.7 0.7 0 0 1 ${r2(x + 0.7)} 12Z`

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-cable-car-0', 10, 8.6, 14, 20.5)]],
    line(CABLE, 1.8, C.c4), tubeHalo(HANGER, 1.2), halo(TROLLEY), halo(CAB),
    heart(4, 2.4, 1.2),
    line(CABLE, 0.7, C.ink),
    ...tube(HANGER, 1.2, C.c3),
    body(TROLLEY, C.c3, 'wm-k', 0.6),
    ['circle', { cx: 11, cy: 3.7, r: 0.55, fill: C.c4, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
    ['circle', { cx: 13, cy: 3.42, r: 0.55, fill: C.c4, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
    body(CAB, G),
    shade('M18.6 15V18.5A1.6 1.6 0 0 1 17 20.1H8V19.6H16.9A1.2 1.2 0 0 0 18.1 18.4V15Z', 0.5),
    body(ROOF, C.c2, 'wm-k', 0.6),
    body(win(6.8), C.c4, 'wm-k', 0.6),
    body(win(12.7), C.c4, 'wm-k', 0.6),
    line('M7.6 15.3L9.6 13M13.5 15.3L15.5 13', 0.6, C.edge, 'wm-k'),
    line('M5 17.9H19', 0.55, C.ink, 'wm-k', 0.45),
    shine('M6 16.5V11.8'),
    line('M7.2 9.5H9.4', 0.55, C.shine, 'wm-shine', 0.8),
  ]
}

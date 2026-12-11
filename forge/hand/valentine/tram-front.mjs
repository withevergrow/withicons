// forge/hand/valentine/tram-front.mjs — a tram from the front: a rosy rounded car with a big cream windscreen and a cream
// route sign, gold headlights, a chocolate pantograph touching the overhead wire, and wheels on a rail; the generated
// boxy body with splayed legs read as a robot or a bus.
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
const G = 'url(#wg-valentine-tram-front-0)'
const CAR = 'M8.5 5.5H15.5A3.5 3.5 0 0 1 19 9V16.8A1.7 1.7 0 0 1 17.3 18.5H6.7A1.7 1.7 0 0 1 5 16.8V9A3.5 3.5 0 0 1 8.5 5.5Z'
const SCREEN = 'M7.9 9.3H16.1A0.9 0.9 0 0 1 17 10.2V12.9A0.9 0.9 0 0 1 16.1 13.8H7.9A0.9 0.9 0 0 1 7 12.9V10.2A0.9 0.9 0 0 1 7.9 9.3Z'
const SIGN = 'M9.8 6.75H14.2A0.5 0.5 0 0 1 14.7 7.25V7.75A0.5 0.5 0 0 1 14.2 8.25H9.8A0.5 0.5 0 0 1 9.3 7.75V7.25A0.5 0.5 0 0 1 9.8 6.75Z'
const PANTO = 'M10.4 5.4L13.2 3.6L10.6 2.2M9.4 2.2H12.6'
const WHEELS = 'M7.4 18.5V19.9M16.6 18.5V19.9'
const RAIL = 'M3 20.9H21'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-tram-front-0', 10, 5.5, 14, 18.5)]],
    line('M1.5 1.6H22.5', 1.6, C.c4),
    tubeHalo(PANTO, 0.9), tubeHalo(WHEELS, 1.8), tubeHalo(RAIL, 1.1), halo(CAR),
    line('M1.5 1.6H22.5', 0.55, C.ink),
    ...tube(PANTO, 0.9, C.c3),
    ...tube(RAIL, 1.1, C.c3),
    ...tube(WHEELS, 1.8, C.c3),
    body(CAR, G),
    shade('M18.6 12V16.8A1.3 1.3 0 0 1 17.3 18.1H8V17.6H17.2A0.9 0.9 0 0 0 18.1 16.7V12Z', 0.5),
    body(SIGN, C.c4, 'wm-k', 0.5),
    body(SCREEN, C.c4, 'wm-k', 0.6),
    line('M8.4 12.7L10.6 10.3M10.8 12.7L12 11.4', 0.65, C.edge, 'wm-k'),
    line('M5 15H19', 0.55, C.ink, 'wm-k', 0.45),
    ['circle', { cx: 8, cy: 16.55, r: 0.9, fill: C.tint, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-k' }],
    ['circle', { cx: 16, cy: 16.55, r: 0.9, fill: C.tint, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-k' }],
    shine('M6.1 13.3V9.2A2.4 2.4 0 0 1 7.4 7.1'),
    heart(20.8, 5.6, 1.25),
  ]
}

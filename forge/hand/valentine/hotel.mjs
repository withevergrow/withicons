// forge/hand/valentine/hotel.mjs — a tall rosy hotel tower with a cream H sign on the roof, two rows of cream windows and an awning over the door; the generated block with a bed notch read as a machine or an arch.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const halo = (d, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', class: cls }]
const body = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, 'stroke-linejoin': 'round', class: cls }]
// a round tube: ink outline under a coloured core (w = visible core width)
const tubeHalo = (d, w, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': w + 1.82, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': w + 0.72, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': w - 0.72, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }],
]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const dot = (cx, cy, r = 0.4) => ['circle', { cx, cy, r, fill: C.shine, 'fill-opacity': 0.9, class: 'wm-shine' }]
const shade = (d, o = 0.5) => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: 'wm-shadow' }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]

const G = 'url(#wg-valentine-hotel-0)'
const TOWER = 'M5.5 6.5H18.5A1 1 0 0 1 19.5 7.5V21.5H4.5V7.5A1 1 0 0 1 5.5 6.5Z'
const SIGN = 'M9.25 1.75H14.75A1 1 0 0 1 15.75 2.75V5.75H8.25V2.75A1 1 0 0 1 9.25 1.75Z'
const WIN = [[6.5, 8.75], [10.75, 8.75], [15, 8.75], [6.5, 12.5], [10.75, 12.5], [15, 12.5]]
  .map(([x, y]) => `M${x} ${y}H${x + 2.5}V${y + 2.25}H${x}Z`).join('')
const DOOR = 'M10.25 17.5H13.75V21.5H10.25Z'
const AWNING = 'M8.75 16.5H15.25V17.25A0.81 0.81 0 0 1 13.63 17.25A0.81 0.81 0 0 1 12 17.25A0.81 0.81 0 0 1 10.38 17.25A0.81 0.81 0 0 1 8.75 17.25Z'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-hotel-0', 10, 6.5, 14, 21.5)]],
    halo(TOWER),
    halo(SIGN),
    heart(20.5, 3.75, 1.4),
    ['path', { d: 'M12 5.75V6.5', stroke: C.ink, 'stroke-width': 1, fill: 'none', class: 'wm-k' }],
    body(SIGN, C.c4),
    ['path', { d: 'M10.6 2.9V4.6M13.4 2.9V4.6M10.6 3.75H13.4', fill: 'none', stroke: C.c2, 'stroke-width': 0.95, 'stroke-linecap': 'round', class: 'wm-k' }],
    body(TOWER, G),
    shade('M19.1 7.4V21.1H17.9V8.4C17.9 7.8 18.4 7.5 19.1 7.4Z'),
    body(WIN, C.c4, 'wm-k', 0.6),
    body(DOOR, C.c3, 'wm-a', 0.6),
    body(AWNING, C.c2, 'wm-a', 0.6),
    shine('M5.6 15.5V8.2A0.6 0.6 0 0 1 6.1 7.6'),
  ]
}

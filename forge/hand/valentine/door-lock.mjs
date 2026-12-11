// forge/hand/valentine/door-lock.mjs — a rosy panelled door in a chocolate frame with a cream knob, and a cream padlock badge with a heart keyhole at the lower right (shackle plate A, body plate S, they nod together); the generated one read as a boot.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const r2 = v => Math.round(v * 100) / 100
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
// the cream die-cut rim behind a shape, an ink-outlined fill, a round ink-cased tube
const rim = (d, cls = 'wm-k', w = 1.82) => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': r2(w), ...LJ, class: cls }]
const ink = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, ...LJ, class: cls }]
const tubeRim = (d, w, cls = 'wm-k') => rim(d, cls, w + 1.82)
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': r2(w + 0.72), ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': r2(w - 0.72), ...LJ, class: cls }],
]
const line = (d, color, w, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: color, 'stroke-width': w, ...LJ, class: cls }]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const dot = (cx, cy, r = 0.4, cls = 'wm-shine') => ['circle', { cx, cy, r, fill: C.shine, 'fill-opacity': 0.9, class: cls }]
const shade = (d, o = 0.5, cls = 'wm-shadow') => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: cls }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]

const G = 'url(#wg-valentine-door-lock-0)'
const FRAME = 'M3.5 21.5V3.5Q3.5 2.25 4.75 2.25H15.25Q16.5 2.25 16.5 3.5V21.5Z'
const DOOR = 'M5.25 21.5V4.75Q5.25 4 6 4H14Q14.75 4 14.75 4.75V21.5Z'
const PANELS = 'M7 6H13V10.5H7Z M7 12.5H10.5V19H7Z'
const SHACKLE = 'M15.5 15.5V13.75A2 2 0 0 1 19.5 13.75V15.5'
const LOCK = 'M14 16.5Q14 15.5 15 15.5H20Q21 15.5 21 16.5V20.5Q21 21.5 20 21.5H15Q14 21.5 14 20.5Z'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-door-lock-0', 8, 4, 12, 21.5)]],
    rim(FRAME),
    heart(20, 4.75, 1.4),
    ink(FRAME, C.c3),
    ink(DOOR, G),
    ['path', { d: PANELS, fill: C.c1, stroke: C.ink, 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-k' }],
    shade('M14.35 5V21.5H13.6V5Z', 0.45),
    shine('M6.4 6V11'),
    // knob
    ['circle', { cx: 8.75, cy: 14.75, r: 0.95, fill: C.c4, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-k' }],
    // padlock badge
    tubeRim(SHACKLE, 1.2, 'wm-a'),
    rim(LOCK, 'wm-s'),
    ...tube(SHACKLE, 1.2, C.c3, 'wm-a'),
    ink(LOCK, C.c4, 'wm-s'),
    ['path', { d: heartD(17.5, 18.25, 1.15), fill: C.c2, stroke: C.ink, 'stroke-width': 0.4, 'stroke-linejoin': 'round', class: 'wm-s' }],
    shade('M20.6 16.2V20.4Q20.6 21.1 19.9 21.1H15.4Q16 20.7 19.6 20.7Q20.2 20.7 20.2 20.1V16.2Z', 0.35, 'wm-s wm-shadow'),
  ]
}

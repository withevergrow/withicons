// forge/hand/valentine/castle.mjs — a fairytale castle: two round-cornered rosy towers with red cone roofs and a heart pennant, a crenellated wall between them, a chocolate arched gate and cream arched windows; the generated floating roofs read as two houses.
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

const G = 'url(#wg-valentine-castle-0)'
const WALL = 'M7.5 21.5V11H9V9.75H10.75V11H13.25V9.75H15V11H16.5V21.5Z'
const TOWER_L = 'M3 21.5V8.5H8V21.5Z'
const TOWER_R = 'M16 21.5V8.5H21V21.5Z'
const ROOF_L = 'M2.25 8.75L5.5 2.75L8.75 8.75Z'
const ROOF_R = 'M15.25 8.75L18.5 2.75L21.75 8.75Z'
const GATE = 'M9.75 21.5V17.25A2.25 2.25 0 0 1 14.25 17.25V21.5Z'
const WIN = 'M4.75 14.5V12.75A.75 .75 0 0 1 6.25 12.75V14.5Z M17.75 14.5V12.75A.75 .75 0 0 1 19.25 12.75V14.5Z M11.25 14V13A.75 .75 0 0 1 12.75 13V14Z'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-castle-0', 9, 8, 14, 22)]],
    rim(WALL),
    rim(TOWER_L),
    rim(TOWER_R),
    rim(ROOF_L),
    rim(ROOF_R),
    heart(12, 5.75, 1.4),
    ink(WALL, G),
    ink(TOWER_L, G),
    ink(TOWER_R, G),
    shade('M7.6 12V21.1H7Z M20.6 9.5V21.1H20Z', 0.5),
    shine('M3.9 10V12.5'),
    shine('M16.9 10V12.5'),
    ink(GATE, C.c3),
    line('M12 16V21.5', C.ink, 0.45),
    ink(WIN, C.c4, 'wm-k', 0.55),
    ink(ROOF_L, C.c2),
    ink(ROOF_R, C.c2),
    shine('M4.9 4.9L3.6 7.6'),
    shine('M17.9 4.9L16.6 7.6'),
  ]
}

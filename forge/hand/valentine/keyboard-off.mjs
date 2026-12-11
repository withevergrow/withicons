// forge/hand/valentine/keyboard-off.mjs — keyboard off: a rosy keyboard with two rows of cream keys and a space bar, struck
// through by a red slash with a cream gap; the generated yellow-orange board lost its keys.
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
const G = 'url(#wg-valentine-keyboard-off-0)'
const BOARD = 'M4 6H20A2 2 0 0 1 22 8V16.5A2 2 0 0 1 20 18.5H4A2 2 0 0 1 2 16.5V8A2 2 0 0 1 4 6Z'
const XS = [3.9, 6.85, 9.8, 12.75, 15.7, 18.65]
const key = (x, y, w = 1.5, h = 1.6) => `M${r2(x + 0.4)} ${y}H${r2(x + w - 0.4)}A0.4 0.4 0 0 1 ${r2(x + w)} ${r2(y + 0.4)}V${r2(y + h - 0.4)}A0.4 0.4 0 0 1 ${r2(x + w - 0.4)} ${r2(y + h)}H${r2(x + 0.4)}A0.4 0.4 0 0 1 ${x} ${r2(y + h - 0.4)}V${r2(y + 0.4)}A0.4 0.4 0 0 1 ${r2(x + 0.4)} ${y}Z`
const KEYS = [...XS.map(x => key(x, 8.1)), ...XS.map(x => key(x, 11)), key(3.9, 13.9), key(18.65, 13.9), key(6.85, 13.9, 10.3)].join(' ')
const SLASH = 'M3 3L21 21'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-keyboard-off-0', 10, 6, 13, 18.5)]],
    halo(BOARD),
    body(BOARD, G),
    shade('M21.6 13V16.5A1.6 1.6 0 0 1 20 18.1H8V17.6H19.9A1.2 1.2 0 0 0 21.1 16.4V13Z', 0.5),
    ['path', { d: KEYS, fill: C.c4, stroke: C.ink, 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-k' }],
    shine('M3 13.5V8.2A1.1 1.1 0 0 1 4.1 7.1'),
    // the slash with its cream gap (badge)
    ['path', { d: SLASH, fill: 'none', stroke: C.c4, 'stroke-width': 4.1, 'stroke-linecap': 'round', class: 'wm-s' }],
    ...tube(SLASH, 1.7, C.c2, 'wm-s'),
  ]
}

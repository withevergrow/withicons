// forge/hand/valentine/wallet-minimal.mjs — a minimal wallet: a rosy rounded body with a cream card peeking out of the top,
// a red flap tab on the right and a gold clasp stud; the generated flat brown tile read as a book.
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
const G = 'url(#wg-valentine-wallet-minimal-0)'
const CARD = 'M6.4 3.6H14.6A0.9 0.9 0 0 1 15.5 4.5V8H5.5V4.5A0.9 0.9 0 0 1 6.4 3.6Z'
const WALLET = 'M5 6.5H18A2.5 2.5 0 0 1 20.5 9V17.5A2.5 2.5 0 0 1 18 20H5A2.5 2.5 0 0 1 2.5 17.5V9A2.5 2.5 0 0 1 5 6.5Z'
const FLAP = 'M15.2 10H21.5V16.5H15.2A2 2 0 0 1 13.2 14.5V12A2 2 0 0 1 15.2 10Z'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-wallet-minimal-0', 9, 6.5, 13, 20)]],
    halo(CARD), halo(WALLET), halo(FLAP, 'wm-a'),
    heart(19.6, 3.8, 1.4),
    body(CARD, C.c4),
    line('M7.2 5.3H11.4', 0.6, C.c2, 'wm-k', 0.9),
    body(WALLET, G),
    shade('M20.1 16.5V17.5A2.1 2.1 0 0 1 18 19.6H6V19.1H17.9A1.7 1.7 0 0 0 19.6 17.4V16.5Z', 0.5),
    line('M2.9 9.2H13.4', 0.55, C.ink, 'wm-k', 0.4),
    shine('M3.9 15.5V9.6A1.6 1.6 0 0 1 5.4 8'),
    body(FLAP, C.c2, 'wm-a'),
    ['circle', { cx: 16.1, cy: 13.25, r: 1.25, fill: C.tint, stroke: C.ink, 'stroke-width': 0.55, class: 'wm-a' }],
    dot(15.75, 12.85, 0.32, 'wm-a'),
  ]
}

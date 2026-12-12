// forge/hand/valentine/fishing-rod.mjs — a sturdy pink rod with a chocolate grip and a big ringed reel, the line dropping from the tip to a red-and-cream bobber and a hook (plate A, it bobs); the generated thin rod lost its line and hook.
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

const ROD = 'M5.25 18.5L18.75 2.75'
const GRIP = 'M2.5 21.75L5.6 18.1'
const LINE = 'M18.75 2.75V11.1M18.75 14.6V16.5'
const HOOK = 'M18.75 16.25V18.75A1.6 1.6 0 0 1 15.55 18.75V18'
const REEL = [8.6, 17.9]

export default function render() {
  return [
    tubeHalo(ROD, 1.6), tubeHalo(GRIP, 2.4),
    ['path', { d: LINE, fill: 'none', stroke: C.c4, 'stroke-width': 2.4, ...LJ, class: 'wm-a' }],
    tubeHalo(HOOK, 0.9, 'wm-a'),
    ['circle', { cx: 18.75, cy: 12.85, r: 2, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-a' }],
    ['circle', { cx: REEL[0], cy: REEL[1], r: 2.6, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-k' }],
    heart(21.25, 6.25, 1.25),
    heart(4.75, 4.5, 1.15),
    ...tube(ROD, 1.6, C.c1),
    ...tube(GRIP, 2.4, C.c3),
    ['path', { d: 'M3.4 20.6L4.6 19.2', fill: 'none', stroke: C.shine, 'stroke-width': 0.45, 'stroke-linecap': 'round', 'stroke-opacity': 0.7, class: 'wm-shine' }],
    ['path', { d: `M6.9 16.6L${REEL[0]} ${REEL[1]}`, fill: 'none', stroke: C.ink, 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['circle', { cx: REEL[0], cy: REEL[1], r: 2.6, fill: C.c1, stroke: C.ink, 'stroke-width': 0.72, class: 'wm-k' }],
    ['path', { d: `M${REEL[0] + 2.15} ${REEL[1] - 1.2}A2.5 2.5 0 0 1 ${REEL[0] - 1.2} ${REEL[1] + 2.2}A2.4 2.4 0 0 0 ${REEL[0] + 2.15} ${REEL[1] - 1.2}Z`, fill: C.shadow, 'fill-opacity': 0.5, class: 'wm-shadow' }],
    ['circle', { cx: REEL[0], cy: REEL[1], r: 1.15, fill: C.c4, stroke: C.ink, 'stroke-width': 0.55, class: 'wm-k' }],
    ['circle', { cx: REEL[0], cy: REEL[1], r: 0.4, fill: C.ink, class: 'wm-k' }],
    ['path', { d: LINE, fill: 'none', stroke: C.ink, 'stroke-width': 0.7, ...LJ, class: 'wm-a' }],
    ...tube(HOOK, 0.9, C.c3, 'wm-a'),
    ['path', { d: 'M16.75 12.85A2 2 0 0 1 20.75 12.85Z', fill: C.c2, class: 'wm-a' }],
    ['path', { d: 'M16.75 12.85A2 2 0 0 0 20.75 12.85Z', fill: C.c4, class: 'wm-a' }],
    ['circle', { cx: 18.75, cy: 12.85, r: 2, fill: 'none', stroke: C.ink, 'stroke-width': 0.72, class: 'wm-a' }],
    ['path', { d: 'M16.8 12.85H20.7', fill: 'none', stroke: C.ink, 'stroke-width': 0.5, class: 'wm-a' }],
    dot(17.95, 12.05, 0.4),
  ]
}

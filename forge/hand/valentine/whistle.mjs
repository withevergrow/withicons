// forge/hand/valentine/whistle.mjs — a side-view coach's whistle: round rosy chamber with a cream side port, a flat mouthpiece to the right with a dark sound slot on top, and a chocolate lanyard ring at the back (plate A); the generated blob read as a teapot.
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

const G = 'url(#wg-valentine-whistle-0)'
const BODY = 'M21 6.5A1 1 0 0 1 22 7.5V9.25A1 1 0 0 1 21 10.25H15.23A6.25 6.25 0 1 1 9.5 6.5Z'
const RING = 'M2.75 6.5A1.75 1.75 0 1 1 6.25 6.5A1.75 1.75 0 1 1 2.75 6.5Z'
const SLOT = 'M11.75 6.5H14.25L13.75 8.25H12.25Z'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-whistle-0', 7, 6.5, 12, 19)]],
    tubeHalo(RING, 1.2, 'wm-a'),
    halo(BODY),
    heart(19.25, 15, 1.45),
    heart(20.5, 2.9, 1),
    ...tube(RING, 1.2, C.c3, 'wm-a'),
    body(BODY, G),
    shade('M15.75 10.25A6.25 6.25 0 0 1 4.2 16C5.6 17.8 7.4 18.6 9.5 18.6C13 18.6 15.6 15.9 15.6 12.6C15.6 11.8 15.65 11 15.75 10.25Z M20.25 6.85H21.1A.7 .7 0 0 1 21.65 7.5V9.25A.7 .7 0 0 1 21 9.9H20.25Z', 0.5),
    ['path', { d: 'M19.5 6.75V10', fill: 'none', stroke: C.ink, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-k' }],
    body(SLOT, C.ink, 'wm-k', 0.5),
    ['circle', { cx: 9.5, cy: 12.75, r: 2.35, fill: C.c4, stroke: C.ink, 'stroke-width': 0.65, class: 'wm-k' }],
    ['circle', { cx: 10.1, cy: 13.35, r: 1.05, fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
    shine('M4.9 11.3A4.9 4.9 0 0 1 7.6 8'),
    shine('M15.5 7.75H18'),
  ]
}

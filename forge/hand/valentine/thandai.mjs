// forge/hand/valentine/thandai.mjs — a tall glass of milky pink thandai with a red straw and almond slivers and a rose petal floating on top; the generated pail with a handle-like straw was unreadable.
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

const G = 'url(#wg-valentine-thandai-0)'
const GLASS = 'M5.5 6.5H18.5L17.1 20.1A1.5 1.5 0 0 1 15.6 21.5H8.4A1.5 1.5 0 0 1 6.9 20.1Z'
const DRINK = 'M6.12 9.5H17.88L16.85 19.6A1 1 0 0 1 15.85 20.5H8.15A1 1 0 0 1 7.15 19.6Z'
const STRAW = 'M13.5 12L16.25 1.75'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-thandai-0', 10, 9.5, 13, 20.5, C.edge, C.c1)]],
    tubeHalo(STRAW, 1.6),
    halo(GLASS),
    heart(4.25, 3.25, 1.4),
    body(GLASS, C.c4),
    ...tube(STRAW, 1.6, C.c2),
    ['path', { d: DRINK, fill: G, class: 'wm-k' }],
    ['path', { d: 'M6.12 9.5H17.88', stroke: C.ink, 'stroke-width': 0.55, fill: 'none', class: 'wm-k' }],
    shade('M17.5 10.4L16.6 19.4A1 1 0 0 1 15.6 20.3H13.2C14.9 19.8 15.9 19 16.05 17.4L16.85 10.4Z', 0.4),
    shine('M7.3 11V16.8'),
    shine('M7.05 7.6H8.6'),
    // garnish floating on the drink (plate A)
    ['ellipse', { cx: 9.25, cy: 9.4, rx: 1.35, ry: 0.65, fill: C.c3, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-a' }],
    ['ellipse', { cx: 11.75, cy: 9.2, rx: 1.1, ry: 0.55, fill: C.c4, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-a' }],
    ['path', { d: heartD(15.6, 9.1, 1.15), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-a' }],
  ]
}

// forge/hand/valentine/paisley.mjs — a rosy paisley (boteh) with its curled tail, a cream inner contour, three cream dots and a cream heart at its heart; the generated teardrop read as a leaf or flame.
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

const G = 'url(#wg-valentine-paisley-0)'
const OUT = 'M10.5 21.5C6.6 21.5 4 18.9 4 15.25C4 12 6.25 10.25 8.75 9.4C10.4 8.85 11.4 7.6 11.8 5.9C12.35 3.75 14 2.25 16.1 2.25C18.4 2.25 20.25 4 20.25 6.3C20.25 7.6 19.6 8.6 18.75 9.3C19.6 10.75 20 12.4 20 14C20 18.5 16 21.5 10.5 21.5Z'
const IN = 'M10.6 19.4C8 19.4 6.1 17.6 6.1 15.25C6.1 13 7.6 11.8 9.5 11.15C11.5 10.5 13.1 9.4 13.8 7.4M16.3 10.4C17.3 11.6 17.9 12.8 17.9 14.1C17.9 17.2 15.1 19.4 10.6 19.4'
const CURL = 'M16.75 7.9C15.6 7.9 14.9 6.9 15.25 5.9C15.65 4.8 17.2 4.6 17.9 5.6C18.6 6.6 18 8.3 16.3 8.9'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-paisley-0', 9, 2, 14, 21.5)]],
    halo(OUT),
    heart(5.5, 5.5, 1.4),
    body(OUT, G),
    shade('M19.55 14C19.55 18.2 16 21.1 10.5 21.1C8.6 21.1 7 20.5 5.9 19.5C7.3 20.1 8.6 20.3 10.5 20.3C15.4 20.3 18.8 17.6 18.9 14Z'),
    ['path', { d: IN, fill: 'none', stroke: C.c4, 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: CURL, fill: 'none', stroke: C.c4, 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: heartD(11.6, 15.1, 2.1), fill: C.c4, stroke: C.ink, 'stroke-width': 0.6, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['circle', { cx: 15.35, cy: 11.6, r: 0.75, fill: C.c4, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
    ['circle', { cx: 15.9, cy: 14.4, r: 0.75, fill: C.c4, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
    ['circle', { cx: 14.6, cy: 17, r: 0.75, fill: C.c4, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
    shine('M5.3 14.2C5.6 12.6 6.6 11.5 8 10.8'),
    shine('M14.2 3.6C14.9 3.1 15.6 3 16.3 3.1'),
  ]
}

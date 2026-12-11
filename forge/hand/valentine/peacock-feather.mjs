// forge/hand/valentine/peacock-feather.mjs — a big rosy teardrop plume with a concentric gold, green and heart-red eye on a long curved quill with side barbs; the generated small eye on a stem read as a lollipop or key.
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

const G = 'url(#wg-valentine-peacock-feather-0)'
const PLUME = 'M7 17C7.5 12.5 9.5 6.5 13.5 3.9C16.5 2 20.6 2.6 21.6 6C22.6 9.5 20 13.3 16.5 15C13.75 16.3 10.25 16.9 7 17Z'
const QUILL = 'M2.75 21.5C3.75 20.5 5.75 19.25 7.5 16.5C8.5 15 9.25 14.25 10.25 13.5'
const BARBS = 'M8.2 13.9L5.5 12.9M10.1 16.5L10.1 19.25M6.4 16.9L4.4 15.8M7.6 18.1L8 20.1'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-peacock-feather-0', 13, 2.5, 15, 16)]],
    halo(PLUME),
    tubeHalo(QUILL, 1.3),
    tubeHalo(BARBS, 1.45),
    heart(4.25, 4.5, 1.5),
    ...tube(BARBS, 1.45, C.c1),
    body(PLUME, G),
    shade('M21.2 8.4C21 11 19.3 13.3 16.6 14.6C14.1 15.8 10.9 16.4 8 16.6C11.4 15.7 14.4 14.8 16.5 13.5C18.8 12.1 20.5 10.4 21.2 8.4Z'),
    ...tube(QUILL, 1.35, C.c4),
    // the eye (plate A)
    ['ellipse', { cx: 16.25, cy: 8.75, rx: 4.3, ry: 4.1, fill: C.tint, stroke: C.ink, 'stroke-width': 0.6, class: 'wm-a' }],
    ['ellipse', { cx: 16.4, cy: 8.75, rx: 2.9, ry: 2.75, fill: C.accent, stroke: C.ink, 'stroke-width': 0.5, class: 'wm-a' }],
    ['path', { d: heartD(16.5, 8.9, 1.6), fill: C.c2, stroke: C.ink, 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['circle', { cx: 15.9, cy: 8.3, r: 0.35, fill: C.shine, 'fill-opacity': 0.9, class: 'wm-shine' }],
    shine('M9.4 11.6C10.1 9.1 11.3 6.9 13.1 5.3'),
  ]
}

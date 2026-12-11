// forge/hand/valentine/sleigh.mjs — a rosy sleigh with a high back and a curled scroll front, a cream heart on its side, gifts in the seat and a gold runner curling up in front; the generated sofa on skis had no curl or presents.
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

const G = 'url(#wg-valentine-sleigh-0)'
const BODY = 'M3 7.5A1.5 1.5 0 0 1 6 7.5V11.25H14C15 11.25 15.6 10 16.6 8.9C17.8 7.6 20.25 7.9 20.25 9.9C20.25 11.25 18.9 11.9 18 11.2C17.4 13.6 16.4 15.75 13.5 15.75H6.25A3.25 3.25 0 0 1 3 12.5Z'
const RUNNER = 'M2.5 19.25H17.5C19.5 19.25 21 18.25 21 16.75C21 15.6 19.9 15.1 19.25 15.75'
const STRUTS = 'M7 15.75V19.25M13.75 15.75V19.25'
const GIFT1 = 'M6.75 6.5H10.75V11.25H6.75Z'
const GIFT2 = 'M10.25 8.25H13.5V11.25H10.25Z'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-sleigh-0', 10, 6, 13, 16)]],
    tubeHalo(RUNNER, 1.5),
    tubeHalo(STRUTS, 1.1),
    halo(GIFT1),
    halo(GIFT2),
    halo(BODY),
    heart(19.5, 3.5, 1.4),
    ...tube(STRUTS, 1.1, C.c3),
    ...tube(RUNNER, 1.5, C.tint),
    body(GIFT1, C.c2, 'wm-k', 0.6),
    ['path', { d: 'M8.75 6.5V11.25M6.75 8.6H10.75', fill: 'none', stroke: C.tint, 'stroke-width': 0.8, class: 'wm-k' }],
    ['path', { d: 'M8.75 6.5C8 5 6.6 5.3 7.3 6.5ZM8.75 6.5C9.5 5 10.9 5.3 10.2 6.5Z', fill: C.tint, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-k' }],
    body(GIFT2, C.accent, 'wm-k', 0.6),
    ['path', { d: 'M11.9 8.25V11.25', fill: 'none', stroke: C.c4, 'stroke-width': 0.8, class: 'wm-k' }],
    body(BODY, G),
    shade('M17.6 12.2C17 14.2 15.8 15.35 13.5 15.35H6.25C5.3 15.35 4.5 15 3.9 14.4C4.6 14.8 5.4 14.9 6.25 14.9H13.5C15.6 14.9 16.7 13.9 17.6 12.2Z'),
    ['path', { d: heartD(10.25, 13.5, 1.35), fill: C.c4, stroke: C.ink, 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: 'M18.4 10.1C18.1 9.4 18.7 8.8 19.3 9.2', fill: 'none', stroke: C.c4, 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-k' }],
    shine('M4.1 12.4V7.6'),
  ]
}

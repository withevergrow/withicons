// forge/hand/valentine/regex.mjs — the regex "dot-star": a round red dot on the baseline at the lower left and a bold
// three-bar pink asterisk raised beside it like ".*" in a pattern; the generated one floated two dots round a snowflake.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const rim = (d, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: cls }]
const ink = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, ...LJ, class: cls }]
// a round tube: cream halo, ink outline, coloured core (w = visible width)
const tubeRim = (d, w, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': w + 1.82, ...LJ, class: cls }]
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': w + 0.72, ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': w - 0.72, ...LJ, class: cls }],
]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const shade = (d, cls = 'wm-shadow') => ['path', { d, fill: 'none', stroke: C.shadow, 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: cls }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]
const G = 'url(#wg-valentine-regex-0)'
const STAR = 'M15.5 3.25V14.25M10.74 6L20.26 11.5M10.74 11.5L20.26 6'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-regex-0', 12, 3, 18, 14.5)]],
    tubeRim(STAR, 3),
    ['circle', { cx: 6, cy: 18, r: 2.6, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-a' }],
    heart(5, 6.25, 1.3),
    ...tube(STAR, 3, G),
    ['circle', { cx: 15.5, cy: 8.75, r: 1.05, fill: C.c2, class: 'wm-k' }],
    shine('M15.5 4.6V6.6'),
    ['circle', { cx: 6, cy: 18, r: 2.6, fill: C.c2, stroke: C.ink, 'stroke-width': 0.72, class: 'wm-a' }],
    ['path', { d: 'M4.55 17.6A1.6 1.6 0 0 1 5.6 16.5', fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-a' }],
  ]
}

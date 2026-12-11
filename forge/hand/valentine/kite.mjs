// forge/hand/valentine/kite.mjs — a diamond kite in pink and red quarters with a chocolate crossed spar (plate A), a
// curly red ribbon tail with two bows (plate S, it sways) and a string trailing to the lower left; the generated one read as a gem.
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
const G = 'url(#wg-valentine-kite-0)'
const KITE = 'M12 1.75L18.75 8L12 16L5.25 8Z'
const QUAD = 'M12 1.75L12 8L5.25 8Z M12 8L18.75 8L12 16Z'
const SPAR = 'M12 2.4V15.3M6 8H18'
const TAIL = 'M12 16C13.6 17.1 10.5 18.3 12.1 19.5C13.5 20.5 15.6 19.4 17.25 21.25'
const bow = (x, y) => `M${x} ${y}L${x - 1.6} ${y - 1.1}V${y + 1.1}Z M${x} ${y}L${x + 1.6} ${y - 1.1}V${y + 1.1}Z`
const BOWS = bow(11.55, 18.35) + ' ' + bow(14.9, 20.15)
const STRING = 'M8.6 12Q5.2 15.4 2.75 21.25'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-kite-0', 9, 2, 13, 16)]],
    ['path', { d: STRING, fill: 'none', stroke: C.c4, 'stroke-width': 2.4, ...LJ, class: 'wm-k' }],
    rim(KITE),
    ['path', { d: TAIL, fill: 'none', stroke: C.c4, 'stroke-width': 2.6, ...LJ, class: 'wm-s' }],
    rim(BOWS, 'wm-s'),
    heart(19.75, 14.25, 1.3),
    ['path', { d: STRING, fill: 'none', stroke: C.ink, 'stroke-width': 0.6, ...LJ, class: 'wm-k' }],
    ink(KITE, G),
    ['path', { d: QUAD, fill: C.c2, class: 'wm-k' }],
    ['path', { d: SPAR, fill: 'none', stroke: C.c3, 'stroke-width': 0.9, ...LJ, class: 'wm-a' }],
    ink(KITE, 'none'),
    shade('M17.6 8.6L12.6 14.5'),
    shine('M13 3.9L16.4 7.1'),
    ['path', { d: TAIL, fill: 'none', stroke: C.ink, 'stroke-width': 0.95, ...LJ, class: 'wm-s' }],
    ink(BOWS, C.c2, 'wm-s', 0.5),
    ['circle', { cx: 11.55, cy: 18.35, r: 0.45, fill: C.ink, class: 'wm-s' }],
    ['circle', { cx: 14.9, cy: 20.15, r: 0.45, fill: C.ink, class: 'wm-s' }],
  ]
}

// forge/hand/valentine/droplet-off.mjs — a whole rosy water drop crossed by a red slash cut out with a cream gap (plate S, it draws in), matching umbrella-off and camera-off; the generated slash broke the drop into shards.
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

const G = 'url(#wg-valentine-droplet-off-0)'
const DROP = 'M12 2.5C14.5 6 19 10 19 14.5A7 7 0 0 1 5 14.5C5 10 9.5 6 12 2.5Z'
const SLASH = 'M3.75 3.75L20.25 20.25'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-droplet-off-0', 9, 4, 14, 21.5)]],
    halo(DROP),
    heart(19.5, 4.5, 1.4),
    body(DROP, G),
    shade('M18.6 14.6A6.6 6.6 0 0 1 8.4 20.15C9.4 20.7 10.6 21 12 21C15.6 21 18.6 18.2 18.6 14.6Z', 0.5),
    shine('M7.4 15.8A4.8 4.8 0 0 1 7.6 11.2'),
    dot(8.4, 9.9, 0.45),
    ['path', { d: SLASH, fill: 'none', stroke: C.c4, 'stroke-width': 4.6, 'stroke-linecap': 'round', class: 'wm-s' }],
    ['path', { d: SLASH, fill: 'none', stroke: C.ink, 'stroke-width': 3.3, 'stroke-linecap': 'round', class: 'wm-s' }],
    ['path', { d: SLASH, fill: 'none', stroke: C.c2, 'stroke-width': 2.1, 'stroke-linecap': 'round', class: 'wm-s' }],
  ]
}

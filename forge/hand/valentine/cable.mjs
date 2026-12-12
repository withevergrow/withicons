// forge/hand/valentine/cable.mjs — a red S-curve cord with a rosy wall plug (cream prongs) at the top and a rosy USB head (cream tip) at the bottom; the generated cramped heads and twisted cord were a mess at 24px.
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

const G = 'url(#wg-valentine-cable-0)'
const CORD = 'M6.5 11C6.5 16.5 11.75 16 12 12C12.25 8 17.5 7.5 17.5 13'
const PLUG = 'M4 5.5H9A1 1 0 0 1 10 6.5V9A2 2 0 0 1 8 11H5A2 2 0 0 1 3 9V6.5A1 1 0 0 1 4 5.5Z'
const PRONGS = 'M4.75 2V5.5M8.25 2V5.5'
const USB = 'M15.5 12.75H19.5A1 1 0 0 1 20.5 13.75V17.5H14.5V13.75A1 1 0 0 1 15.5 12.75Z'
const TIP = 'M15.25 17.5H19.75V21.5H15.25Z'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-cable-0', 10, 5.5, 13, 18)]],
    tubeHalo(CORD, 1.7),
    tubeHalo(PRONGS, 1.3, 'wm-a'),
    halo(PLUG, 'wm-a'),
    halo(USB, 'wm-a'),
    halo(TIP, 'wm-a'),
    heart(20, 5, 1.4),
    ...tube(CORD, 1.7, C.c2),
    ...tube(PRONGS, 1.3, C.c4, 'wm-a'),
    body(PLUG, G, 'wm-a'),
    shine('M4.1 9V7.1', 'wm-shine'),
    body(TIP, C.c4, 'wm-a'),
    ['path', { d: 'M16.4 19H17.1M17.9 19H18.6', fill: 'none', stroke: C.ink, 'stroke-width': 0.8, 'stroke-linecap': 'square', class: 'wm-a' }],
    body(USB, G, 'wm-a'),
    shine('M15.6 16V14.3'),
  ]
}

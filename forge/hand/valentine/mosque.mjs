// forge/hand/valentine/mosque.mjs — a bold pink onion dome with a gold crescent finial (plate S) on a cream hall with a
// solid arched door, and one slim pink minaret with a gold cap at the right; the generated one was tiny and low-contrast.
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
const G = 'url(#wg-valentine-mosque-0)'
const DOME = 'M4.25 13.25C3.4 10.4 6 8.6 7.9 7.6C8.7 7.15 9.2 6.6 9.5 5.75C9.8 6.6 10.3 7.15 11.1 7.6C13 8.6 15.6 10.4 14.75 13.25Z'
const HALL = 'M3 13.25H16V21.5H3Z'
const DOOR = 'M7.75 21.5V18.25C7.75 17.2 8.6 16.4 9.5 15.9C10.4 16.4 11.25 17.2 11.25 18.25V21.5Z'
const MIN = 'M17.75 9.5H20.75V21.5H17.75Z'
const CAP = 'M17.35 9.5L19.25 4.25L21.15 9.5Z'
const BALC = 'M17.1 12.25H21.4V13.6H17.1Z'
const MOON = 'M10.35 1.4A1.75 1.75 0 1 0 10.75 4.6A1.4 1.4 0 1 1 10.35 1.4Z'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-mosque-0', 7, 5.5, 11, 21.5)]],
    rim(HALL), rim(DOME), rim(MIN), rim(CAP), rim(BALC),
    tubeRim('M9.5 5.75V4.6', 0.9, 'wm-s'), rim(MOON, 'wm-s'),
    heart(3.5, 4.5, 1.25),
    ink(HALL, C.c4),
    ink(DOME, G),
    shine('M6.1 10.4C6.6 9.7 7.3 9.15 8 8.7'),
    shade('M13.9 12.3C14.05 11.6 13.9 11 13.5 10.4'),
    ink(DOOR, C.ink, 'wm-k', 0.5),
    ['path', { d: 'M4.75 16.25V17.75M14.25 16.25V17.75', fill: 'none', stroke: C.c2, 'stroke-width': 1.3, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M15.4 14V21', fill: 'none', stroke: C.shadow, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.35, class: 'wm-shadow' }],
    ink(MIN, G),
    ink(BALC, C.c2, 'wm-k', 0.55),
    ink(CAP, C.tint, 'wm-k', 0.6),
    shine('M18.6 15V19.5'),
    ...tube('M9.5 5.75V4.6', 0.9, C.tint, 'wm-s'),
    ink(MOON, C.tint, 'wm-s', 0.55),
  ]
}

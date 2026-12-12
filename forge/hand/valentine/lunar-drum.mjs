// forge/hand/valentine/lunar-drum.mjs — a red festival drum on a chocolate stand: cream drumhead with a crisp gold rim,
// rows of gold tension studs, and two crossed drumsticks with red knobs resting on the head (plate A); the generated one read as a cake.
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
const G = 'url(#wg-valentine-lunar-drum-0)'
const BODY = 'M4.5 10.5C3.6 12.6 3.6 15.4 4.5 17.5C5.6 18.9 8.6 19.5 12 19.5C15.4 19.5 18.4 18.9 19.5 17.5C20.4 15.4 20.4 12.6 19.5 10.5Z'
const HEAD = 'M4.5 10.5A7.5 2.25 0 1 0 19.5 10.5A7.5 2.25 0 1 0 4.5 10.5Z'
const SKIN = 'M5.9 10.5A6.1 1.5 0 1 0 18.1 10.5A6.1 1.5 0 1 0 5.9 10.5Z'
const LEGS = 'M7 18.6L5 21.75M17 18.6L19 21.75M6.6 20.3H17.4'
const STICKS = 'M6.25 1.75L14.6 8.85M17.75 1.75L9.4 8.85'
const STUDS = [[5.6, 13.1], [8.8, 13.8], [12, 14.05], [15.2, 13.8], [18.4, 13.1]]
const STUDS2 = [[5.6, 16.6], [8.8, 17.6], [12, 17.85], [15.2, 17.6], [18.4, 16.6]]

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-lunar-drum-0', 10, 9, 13, 19.5)]],
    tubeRim(LEGS, 1.5), rim(BODY), rim(HEAD),
    tubeRim(STICKS, 1.3, 'wm-a'),
    ['circle', { cx: 14.6, cy: 8.85, r: 1.25, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-a' }],
    ['circle', { cx: 9.4, cy: 8.85, r: 1.25, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-a' }],
    ...tube(LEGS, 1.5, C.c3),
    ink(BODY, G),
    shade('M19.2 13.2C19.35 14.6 19.2 16 18.8 16.9'),
    shine('M5.2 13.4C5.1 14.3 5.15 15.3 5.4 16.1'),
    ...STUDS.map(([x, y]) => ['circle', { cx: x, cy: y, r: 0.55, fill: C.tint, stroke: C.ink, 'stroke-width': 0.4, class: 'wm-k' }]),
    ...STUDS2.map(([x, y]) => ['circle', { cx: x, cy: y, r: 0.55, fill: C.tint, stroke: C.ink, 'stroke-width': 0.4, class: 'wm-k' }]),
    ink(HEAD, C.tint),
    ink(SKIN, C.c4, 'wm-k', 0.5),
    ...tube(STICKS, 1.3, C.c3, 'wm-a'),
    ['circle', { cx: 14.6, cy: 8.85, r: 1.25, fill: C.c2, stroke: C.ink, 'stroke-width': 0.6, class: 'wm-a' }],
    ['circle', { cx: 9.4, cy: 8.85, r: 1.25, fill: C.c2, stroke: C.ink, 'stroke-width': 0.6, class: 'wm-a' }],
  ]
}

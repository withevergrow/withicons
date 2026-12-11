// forge/hand/valentine/cctv.mjs — a security camera: a cream box under a pink sun visor with a ringed lens at the front,
// a red recording light and a chocolate arm to a wall plate; the generated rotated bar read as a megaphone or hammer.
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
const G = 'url(#wg-valentine-cctv-0)'
const WALL = 'M20 10.5H21A1 1 0 0 1 22 11.5V20.5A1 1 0 0 1 21 21.5H20A1 1 0 0 1 19 20.5V11.5A1 1 0 0 1 20 10.5Z'
const ARM = 'M18.8 18.25H13.5V15'
const BODY = 'M5 8H15.75A1.75 1.75 0 0 1 17.5 9.75V13.5A1.75 1.75 0 0 1 15.75 15.25H5A1.75 1.75 0 0 1 3.25 13.5V9.75A1.75 1.75 0 0 1 5 8Z'
const VISOR = 'M3 5.25H16.75A1.38 1.38 0 0 1 18.13 6.63A1.38 1.38 0 0 1 16.75 8H3A1.38 1.38 0 0 1 3 5.25Z'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-cctv-0', 8, 5, 9, 8.5)]],
    tubeRim(ARM, 1.6), rim(WALL), rim(BODY), rim(VISOR),
    ['circle', { cx: 4.6, cy: 11.6, r: 2.9, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-k' }],
    heart(20.25, 4.5, 1.35),
    ...tube(ARM, 1.6, C.c3),
    ink(WALL, C.c3),
    ['circle', { cx: 20.5, cy: 12, r: 0.35, fill: C.c4, class: 'wm-k' }],
    ['circle', { cx: 20.5, cy: 20, r: 0.35, fill: C.c4, class: 'wm-k' }],
    ink(BODY, C.c4),
    shade('M16.6 14.3H8.4'),
    ['circle', { cx: 15.5, cy: 10.6, r: 0.8, fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: 'M9.75 11.6H13.5M9.75 13.2H13.5', fill: 'none', stroke: C.edge, 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-k' }],
    ink(VISOR, G),
    shine('M4.3 6.2H9'),
    ['circle', { cx: 4.6, cy: 11.6, r: 2.9, fill: C.c1, stroke: C.ink, 'stroke-width': 0.72, class: 'wm-k' }],
    ['circle', { cx: 4.6, cy: 11.6, r: 1.5, fill: C.ink, class: 'wm-k' }],
    ['circle', { cx: 4.05, cy: 11.05, r: 0.5, fill: C.shine, 'fill-opacity': 0.95, class: 'wm-shine' }],
  ]
}

// forge/hand/valentine/shapes.mjs — a tidy pyramid of three equal pink toys: a rounded triangle on top, a circle and a
// square side by side below, all in the one rosy gradient; the generated cluster mixed pink and brown at random spacing.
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
const G = 'url(#wg-valentine-shapes-0)'
// rounded triangle, apex (12, 1.6), base y 11 from x 6.75 to 17.25
const TRI = 'M11.46 2.56Q12 1.6 12.54 2.56L16.6 9.8Q17.25 11 15.9 11H8.1Q6.75 11 7.4 9.8Z'
const CIRC = 'M2.75 17A4.25 4.25 0 1 0 11.25 17A4.25 4.25 0 1 0 2.75 17Z'
const SQ = 'M14.5 12.75H19.5A1.75 1.75 0 0 1 21.25 14.5V19.5A1.75 1.75 0 0 1 19.5 21.25H14.5A1.75 1.75 0 0 1 12.75 19.5V14.5A1.75 1.75 0 0 1 14.5 12.75Z'

export default function render() {
  return [
    ['defs', {}, [['linearGradient', { id: 'wg-valentine-shapes-0', x1: 0, y1: 0, x2: 0.3, y2: 1 }, [
      ['stop', { offset: 0, 'stop-color': C.c1 }], ['stop', { offset: 0.4, 'stop-color': C.c1 }], ['stop', { offset: 1, 'stop-color': C.c2 }]]]]],
    rim(TRI), rim(CIRC, 'wm-a'), rim(SQ, 'wm-a'),
    heart(19.5, 5, 1.25),
    ink(TRI, G),
    shade('M15.7 10.15H9.4'),
    shine('M9.85 7.75L11.1 5.5'),
    ink(CIRC, G, 'wm-a'),
    ['path', { d: 'M10.1 18.3A3.3 3.3 0 0 1 8.4 20.15', fill: 'none', stroke: C.shadow, 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-a' }],
    ['path', { d: 'M4.15 16.1A3 3 0 0 1 5.8 14.25', fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-a' }],
    ink(SQ, G, 'wm-a'),
    ['path', { d: 'M20.4 15V19.4A1 1 0 0 1 19.4 20.4H15', fill: 'none', stroke: C.shadow, 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-a' }],
    ['path', { d: 'M13.85 16.2V14.9A1.05 1.05 0 0 1 14.9 13.85H16.2', fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-a' }],
  ]
}

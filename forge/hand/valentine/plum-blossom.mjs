// forge/hand/valentine/plum-blossom.mjs — a long chocolate plum twig rising from the lower left (plate A) with two pink
// buds and one open five-petal bloom whose red centre carries gold-tipped stamens (plate S); the generated twig looked broken.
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
const f = v => Math.round(v * 100) / 100
const G = 'url(#wg-valentine-plum-blossom-0)'
const CX = 14.5, CY = 9
const PETALS = [0, 1, 2, 3, 4].map(k => {
  const a = (-90 + 72 * k) * Math.PI / 180
  return [f(CX + Math.cos(a) * 3.3), f(CY + Math.sin(a) * 3.3)]
})
const R = 3
const TWIG = 'M2.75 21.5C4.6 19.4 6.4 17.8 8.6 16.2C10.4 14.9 11.8 13.2 12.9 11.4'
const SIDE = 'M7.3 17.1C6.5 15.4 6.2 13.7 6.5 12.2M10.7 14.5C12.6 14.9 14.4 15.8 15.7 17.2'
const BUD1 = 'M6.6 8.4C7.8 9.2 8 10.9 6.9 11.9C5.7 11.9 4.9 10.6 5.3 9.4C5.6 8.9 6 8.5 6.6 8.4Z'
const BUD2 = 'M18.1 17.1C18.6 18.5 17.9 20.1 16.5 20.2C15.6 19.4 15.6 17.9 16.6 17.2C17.1 16.9 17.6 16.9 18.1 17.1Z'
const STAMENS = [0, 1, 2, 3, 4].map(k => {
  const a = (-54 + 72 * k) * Math.PI / 180
  return [f(CX + Math.cos(a) * 2.6), f(CY + Math.sin(a) * 2.6)]
})

export default function render() {
  const disc = ([x, y], r) => `M${f(x - r)} ${y}A${r} ${r} 0 1 0 ${f(x + r)} ${y}A${r} ${r} 0 1 0 ${f(x - r)} ${y}Z`
  return [
    ['defs', {}, [['radialGradient', { id: 'wg-valentine-plum-blossom-0', cx: CX, cy: CY, r: 6, gradientUnits: 'userSpaceOnUse' }, [
      ['stop', { offset: 0, 'stop-color': C.c4 }], ['stop', { offset: 0.35, 'stop-color': C.c1 }], ['stop', { offset: 1, 'stop-color': C.c1 }]]]]],
    tubeRim(TWIG, 1.6, 'wm-a'), tubeRim(SIDE, 1.1, 'wm-a'), rim(BUD1, 'wm-a'), rim(BUD2, 'wm-a'),
    ...PETALS.map(p => rim(disc(p, R))),
    heart(20.6, 14.2, 1.25),
    ...tube(TWIG, 1.6, C.c3, 'wm-a'), ...tube(SIDE, 1.1, C.c3, 'wm-a'),
    ink(BUD1, C.c1, 'wm-a', 0.6), ink(BUD2, C.c1, 'wm-a', 0.6),
    ['path', { d: 'M6.45 11.95L6.9 10.6M16.45 17.25L16.9 18.4', fill: 'none', stroke: C.c2, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-a' }],
    ...PETALS.map(p => ink(disc(p, R), G)),
    ['path', { d: PETALS.map(p => disc(p, R)).join(''), fill: G, class: 'wm-k' }],
    shine(`M${f(PETALS[0][0] - 1.6)} ${f(PETALS[0][1] - 0.3)}A1.7 1.7 0 0 1 ${f(PETALS[0][0] - 0.3)} ${f(PETALS[0][1] - 1.6)}`),
    ['circle', { cx: CX, cy: CY, r: 1.6, fill: C.c2, stroke: C.ink, 'stroke-width': 0.55, class: 'wm-s' }],
    ['path', { d: STAMENS.map(([x, y]) => `M${f(CX + (x - CX) * 0.55)} ${f(CY + (y - CY) * 0.55)}L${x} ${y}`).join(''), fill: 'none', stroke: C.ink, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-s' }],
    ...STAMENS.map(([x, y]) => ['circle', { cx: x, cy: y, r: 0.5, fill: C.tint, stroke: C.ink, 'stroke-width': 0.35, class: 'wm-s' }]),
  ]
}

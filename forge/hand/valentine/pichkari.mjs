// forge/hand/valentine/pichkari.mjs — a Holi water gun aimed up and to the right: a chocolate T-handle plunger, a bold
// pink barrel with gold bands, a gold nozzle and a fan of round colour drops spraying out (plate S); the generated tube read as a syringe.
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
// local frame: origin O, axis U along the barrel (pointing up-right), N across it
const O = [3, 18.9], A = -32 * Math.PI / 180, U = [Math.cos(A), Math.sin(A)], N = [-U[1], U[0]]
const P = (x, y) => `${f(O[0] + U[0] * x + N[0] * y)} ${f(O[1] + U[1] * x + N[1] * y)}`
const poly = pts => 'M' + pts.map(([x, y]) => P(x, y)).join('L') + 'Z'
const G = 'url(#wg-valentine-pichkari-0)'
const HANDLE = poly([[0, -3.1], [1.6, -3.1], [1.6, 3.1], [0, 3.1]])
const ROD = poly([[1.6, -0.8], [4, -0.8], [4, 0.8], [1.6, 0.8]])
const BARREL = poly([[3.8, -3.1], [12.2, -3.1], [12.2, 3.1], [3.8, 3.1]])
const BANDS = poly([[4.9, -3.1], [6, -3.1], [6, 3.1], [4.9, 3.1]]) + ' ' + poly([[10.6, -3.1], [11.7, -3.1], [11.7, 3.1], [10.6, 3.1]])
const NOZZLE = poly([[12.2, -2.4], [13.6, -0.75], [15.9, -0.6], [15.9, 0.6], [13.6, 0.75], [12.2, 2.4]])
// spray: round drops of Holi colour fanning out of the spout
const disc = (x, y, r) => { const [cx, cy] = P(x, y).split(' ').map(Number); return `M${f(cx - r)} ${cy}A${r} ${r} 0 1 0 ${f(cx + r)} ${cy}A${r} ${r} 0 1 0 ${f(cx - r)} ${cy}Z` }
const DROPS = [[disc(17.9, 0, 1.4), C.c1], [disc(20.2, -2.4, 1.15), C.accent], [disc(20.4, 2, 1.15), C.tint]]

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-pichkari-0', 8, 9, 11, 17.5)]],
    rim(HANDLE), rim(ROD), rim(BARREL), rim(NOZZLE),
    ...DROPS.map(([d]) => rim(d, 'wm-s')),
    heart(4.25, 5.25, 1.3),
    ink(HANDLE, C.c3), ink(ROD, C.c3),
    ink(BARREL, G),
    ['path', { d: BANDS, fill: C.tint, stroke: C.ink, 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-k' }],
    shade(`M${P(6.6, 2.35)}L${P(10, 2.35)}`),
    shine(`M${P(6.7, -2)}L${P(9.8, -2)}`),
    ink(NOZZLE, C.tint, 'wm-k', 0.6),
    ...DROPS.map(([d, c]) => ink(d, c, 'wm-s', 0.55)),
  ]
}

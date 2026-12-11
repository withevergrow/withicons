// forge/hand/valentine/chart-bubble.mjs — a bold chocolate L axis with three well-spaced bubbles (large, medium, small) in pink and red rising inside the plot; the generated bubbles crowded the axis and clipped the top right.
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

const AXIS = 'M3.25 3V20.75H21'
const B = [[15.5, 8, 4.25, 0], [8.75, 13.5, 2.85, 1], [16.75, 16, 1.85, 2]]

export default function render() {
  return [
    ['defs', {}, [
      lin('wg-valentine-chart-bubble-0', 13, 4, 18, 12.25),
      lin('wg-valentine-chart-bubble-1', 7, 10.5, 10.5, 16.5, C.c2, C.shadow),
      lin('wg-valentine-chart-bubble-2', 15.5, 14, 18, 18, C.edge, C.c1),
    ]],
    tubeHalo(AXIS, 1.7),
    ...B.map(([x, y, r]) => ['circle', { cx: x, cy: y, r, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-k' }]),
    heart(7.25, 4.75, 1.3),
    heart(20.5, 17.5, 1.05),
    ...tube(AXIS, 1.7, C.c3),
    ...B.flatMap(([x, y, r, i]) => [
      ['circle', { cx: x, cy: y, r, fill: `url(#wg-valentine-chart-bubble-${i})`, stroke: C.ink, 'stroke-width': 0.72, class: 'wm-k' }],
      ['path', { d: `M${r2(x + r * 0.87)} ${r2(y + r * 0.2)}A${r2(r * 0.82)} ${r2(r * 0.82)} 0 0 1 ${r2(x - r * 0.3)} ${r2(y + r * 0.85)}A${r2(r * 0.9)} ${r2(r * 0.9)} 0 0 0 ${r2(x + r * 0.87)} ${r2(y + r * 0.2)}Z`, fill: C.shadow, 'fill-opacity': 0.45, class: 'wm-shadow' }],
      r > 2 ? shine(`M${r2(x - r * 0.62)} ${r2(y - r * 0.05)}A${r2(r * 0.62)} ${r2(r * 0.62)} 0 0 1 ${r2(x - r * 0.05)} ${r2(y - r * 0.62)}`) : dot(r2(x - r * 0.35), r2(y - r * 0.35), 0.4),
    ]),
  ]
}

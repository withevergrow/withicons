// forge/hand/valentine/snail.mjs — a big round rosy shell with a bold chocolate spiral (plate A) riding on a separate cream foot that rises into a head with two eye stalks and a smile; the generated shell was tiny and merged with the body.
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

const G = 'url(#wg-valentine-snail-0)'
const FOOT = 'M2 19.75C2.75 18.5 4 17.75 5.5 17.75H15.75V13.5C15.75 11.9 16.9 10.75 18.5 10.75C20.1 10.75 21.25 11.9 21.25 13.5V17.5C21.25 19 20.25 20.25 18.5 20.25H2.6C2.1 20.25 1.8 20.1 2 19.75Z'
const CX = 9.5, CY = 11.25, R = 6.5
const SHELL = `M${CX - R} ${CY}A${R} ${R} 0 1 0 ${CX + R} ${CY}A${R} ${R} 0 1 0 ${CX - R} ${CY}Z`
// a spiral of half-turns opening out from the centre
const SPIRAL = `M${CX + 0.2} ${CY + 0.2}A0.95 0.95 0 0 1 ${CX + 2.1} ${CY + 0.2}A1.95 1.95 0 0 1 ${CX - 1.8} ${CY + 0.2}A2.95 2.95 0 0 1 ${CX + 4.1} ${CY + 0.2}A3.95 3.95 0 0 1 ${r2(CX - 3.4)} ${r2(CY + 2.2)}`
const STALKS = 'M17.4 11.3L16.6 6.6M19.6 11.3L20.6 6.6'

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-snail-0', 6, 5, 12, 17.75)]],
    tubeHalo(STALKS, 0.9),
    ['circle', { cx: 16.5, cy: 5.9, r: 1.35, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-k' }],
    ['circle', { cx: 20.75, cy: 5.9, r: 1.35, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, class: 'wm-k' }],
    halo(FOOT),
    halo(SHELL, 'wm-a'),
    heart(3, 3.75, 1.3),
    ...tube(STALKS, 0.9, C.c3),
    ['circle', { cx: 16.5, cy: 5.9, r: 1.35, fill: C.c4, stroke: C.ink, 'stroke-width': 0.6, class: 'wm-k' }],
    ['circle', { cx: 20.75, cy: 5.9, r: 1.35, fill: C.c4, stroke: C.ink, 'stroke-width': 0.6, class: 'wm-k' }],
    ['circle', { cx: 16.8, cy: 6.1, r: 0.6, fill: C.ink, class: 'wm-k' }],
    ['circle', { cx: 21.05, cy: 6.1, r: 0.6, fill: C.ink, class: 'wm-k' }],
    body(FOOT, C.edge),
    shade('M20.85 16.6V17.5C20.85 18.8 20 19.85 18.5 19.85H3.2C3 19.85 2.9 19.75 3 19.6H18.5C19.85 19.6 20.6 18.6 20.85 16.6Z', 0.55),
    ['path', { d: 'M18 15.4Q19 16.2 20 15.4', fill: 'none', stroke: C.ink, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['circle', { cx: 20.55, cy: 14.25, r: 0.55, fill: C.c2, 'fill-opacity': 0.55, class: 'wm-k' }],
    shine('M16.9 15.6V13.6C16.9 12.8 17.4 12.1 18.2 11.95'),
    body(SHELL, G, 'wm-a'),
    shade(`M${CX + 6.05} ${CY + 1.8}A${R - 0.4} ${R - 0.4} 0 0 1 ${CX - 2.9} ${CY + 5.2}A6.1 6.1 0 0 0 ${CX + 6.05} ${CY + 1.8}Z`, 0.5, 'wm-a'),
    ['path', { d: SPIRAL, fill: 'none', stroke: C.c3, 'stroke-width': 1.1, ...LJ, class: 'wm-a' }],
    shine(`M${CX - 5.2} ${CY - 0.6}A5.3 5.3 0 0 1 ${CX - 2.4} ${CY - 4.7}`, 'wm-shine'),
  ]
}

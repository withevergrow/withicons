// forge/hand/valentine/trending-up-down.mjs — two trend lines that cross once at a clean right angle: a rosy rising line with a red arrowhead in front, a chocolate falling line with its own arrowhead behind (plate A), each ink-cased on the cream rim; the generated zig-zags knotted into a shuffle mark.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const r2 = v => Math.round(v * 100) / 100
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
// the cream die-cut rim behind a shape, an ink-outlined fill, a round ink-cased tube
const rim = (d, cls = 'wm-k', w = 1.82) => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': r2(w), ...LJ, class: cls }]
const ink = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, ...LJ, class: cls }]
const tubeRim = (d, w, cls = 'wm-k') => rim(d, cls, w + 1.82)
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': r2(w + 0.72), ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': r2(w - 0.72), ...LJ, class: cls }],
]
const line = (d, color, w, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: color, 'stroke-width': w, ...LJ, class: cls }]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const dot = (cx, cy, r = 0.4, cls = 'wm-shine') => ['circle', { cx, cy, r, fill: C.shine, 'fill-opacity': 0.9, class: cls }]
const shade = (d, o = 0.5, cls = 'wm-shadow') => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: cls }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]

const G = 'url(#wg-valentine-trending-up-down-0)'
const UP = 'M2.75 18.5L7.5 13.5L10.5 16L18.25 8.25'
const DOWN = 'M2.75 5.25L6.75 9.25L10.5 7.5L18.25 15.25'
// an arrowhead: tip, pointing along (dx, dy)
const head = (tx, ty, dx, dy, s = 3.4) => {
  const L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, bx = tx - ux * s, by = ty - uy * s, w = s * 0.72
  return `M${r2(tx)} ${r2(ty)}L${r2(bx - uy * w)} ${r2(by + ux * w)}L${r2(bx + uy * w)} ${r2(by - ux * w)}Z`
}
const UPH = head(21.25, 5.25, 1, -1)
const DOWNH = head(21.25, 18.25, 1, 1)

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-trending-up-down-0', 4, 18, 18, 6)]],
    tubeRim(DOWN, 2, 'wm-a'),
    rim(DOWNH, 'wm-a'),
    heart(21, 11.75, 1.05),
    heart(12.25, 20.5, 1.2),
    ...tube(DOWN, 2, C.c3, 'wm-a'),
    ink(DOWNH, C.c3, 'wm-a'),
    tubeRim(UP, 2),
    rim(UPH),
    ...tube(UP, 2, G),
    ink(UPH, C.c2),
    shine('M3.6 17.5L6.9 14'),
  ]
}

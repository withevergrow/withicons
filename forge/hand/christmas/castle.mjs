// forge/hand/christmas/castle.mjs — a cranberry castle: three towers with battlements (a tall keep between two side towers), curtain walls, an arched gold gate, dark arched windows, a pine pennant on the keep and snow on every battlement (replaces two red cones on green blocks that read as a house with horns).
const NAME = 'castle'
import { C, num } from '../../styles/_christmas-core.mjs'

const id = n => `wg-christmas-${NAME}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const INK = { stroke: C.ink, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
const P = (a, b) => `${num(a)} ${num(b)}`
const poly = pts => 'M' + pts.map(([x, y]) => P(x, y)).join('L') + 'Z'
const circ = (cx, cy, r) => `M${P(cx - r, cy)}a${num(r)} ${num(r)} 0 1 0 ${num(2 * r)} 0a${num(r)} ${num(r)} 0 1 0 ${num(-2 * r)} 0z`
const rr = (x0, y0, x1, y1, r) => `M${P(x0 + r, y0)}H${num(x1 - r)}A${num(r)} ${num(r)} 0 0 1 ${P(x1, y0 + r)}V${num(y1 - r)}A${num(r)} ${num(r)} 0 0 1 ${P(x1 - r, y1)}H${num(x0 + r)}A${num(r)} ${num(r)} 0 0 1 ${P(x0, y1 - r)}V${num(y0 + r)}A${num(r)} ${num(r)} 0 0 1 ${P(x0 + r, y0)}Z`
const sparkle = (x, y, r) => { const q = r * 0.22; return ['path', { d: `M${P(x, y - r)}Q${P(x + q, y - q)} ${P(x + r, y)}Q${P(x + q, y + q)} ${P(x, y + r)}Q${P(x - q, y + q)} ${P(x - r, y)}Q${P(x - q, y - q)} ${P(x, y - r)}z`, fill: C.accent, stroke: C.ink, 'stroke-width': 0.28, 'stroke-linejoin': 'round', class: 'wm-deco' }] }
// the style's shared light: warm from the upper left, shade pooling low
const light = (n, x1, y1, x2, y2) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' },
  [st(0, C.shine, 0.34), st(0.42, C.shine, 0), st(0.58, C.shadow, 0), st(1, C.shadow, 0.42)]]
const snowG = (n, y1, y2) => ['linearGradient', { id: id(n), x1: 0, y1, x2: 0, y2, gradientUnits: 'userSpaceOnUse' }, [st(0.25, C.shine), st(1, C.tint)]]
// a snow cap resting on the surface top(x) between xa and xb: thick in the middle, thinning to nothing, soft drips
function snow(xa, xb, top, { up = 1.1, dn = 0.7, drips = [], ph = 0.7, maxDn = 1.2, n = 24 } = {}) {
  const U = [], L = []
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = xa + (xb - xa) * t, e = Math.pow(Math.sin(Math.PI * t), 0.45)
    let d = dn * e * (1 + 0.16 * Math.sin(x * 2.1 + ph))
    for (const [cx, w, l] of drips) { const u = (x - cx) / w; if (Math.abs(u) < 1) d = Math.max(d, (dn + l * Math.sqrt(1 - u * u)) * e) }
    U.push([x, top(x) - up * e * (1 + 0.08 * Math.sin(x * 1.4 + ph))]); L.push([x, top(x) + Math.min(d, maxDn)])
  }
  return [...U, ...L.reverse().slice(1, -1)]
}
const snowNodes = (cap, n) => [
  ['path', { d: poly(cap.map(([x, y]) => [x, y + 0.36])), fill: C.shadow, 'fill-opacity': 0.3, class: 'wm-deco' }],
  ['path', { d: poly(cap), fill: url(n), stroke: C.ink, 'stroke-width': 0.42, 'stroke-linejoin': 'round', class: 'wm-deco' }],
]
// an ink-cased stroke: ink underneath, colour on top
const line2 = (d, col, w, cls, extra = {}) => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': num(w + 1.2), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra, class: cls }],
  ['path', { d, fill: 'none', stroke: col, 'stroke-width': num(w), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra, class: cls }],
]
// the style's holly sprig: two leaves and three berries
const holly = (x, y) => [
  ['path', { d: `M${P(x, y)}q-1 -1.1 -2.2 -.5q.5 1.2 2.2 .5zM${P(x, y)}q1 -1.1 2.2 -.5q-.5 1.2 -2.2 .5z`, fill: C.c2, stroke: C.ink, 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-deco' }],
  ['circle', { cx: num(x - 0.45), cy: num(y + 0.15), r: 0.55, fill: C.c1, stroke: C.ink, 'stroke-width': 0.28, class: 'wm-deco' }],
  ['circle', { cx: num(x + 0.45), cy: num(y + 0.15), r: 0.55, fill: C.c1, stroke: C.ink, 'stroke-width': 0.28, class: 'wm-deco' }],
  ['circle', { cx: num(x), cy: num(y - 0.55), r: 0.55, fill: C.c1, stroke: C.ink, 'stroke-width': 0.28, class: 'wm-deco' }],
]
// a body shape: fill, ink outline, then the shared light on top
const body = (d, col, cls = 'wm-k', g = 0) => [
  ['path', { d, fill: col, ...INK, class: cls }],
  ['path', { d, fill: url(g), class: 'wm-shine' }],
]

const WALL = poly([[2.5, 21.25], [2.5, 8], [4, 8], [4, 9.5], [6, 9.5], [6, 8], [7.5, 8], [7.5, 12.5], [9, 12.5], [9, 5], [10.75, 5], [10.75, 6.5], [13.25, 6.5], [13.25, 5], [15, 5], [15, 12.5], [16.5, 12.5], [16.5, 8], [18, 8], [18, 9.5], [20, 9.5], [20, 8], [21.5, 8], [21.5, 21.25]])
const GATE = 'M10 21.25V17.75A2 2 0 0 1 14 17.75V21.25Z'
const WINDOWS = ['M4.25 15.5V13.25A.75 .75 0 0 1 5.75 13.25V15.5Z', 'M18.25 15.5V13.25A.75 .75 0 0 1 19.75 13.25V15.5Z', 'M11.25 11.5V9.5A.75 .75 0 0 1 12.75 9.5V11.5Z'].join('')
const TOPS = [[2.5, 4, 8], [4, 6, 9.5], [6, 7.5, 8], [7.5, 9, 12.5], [9, 10.75, 5], [10.75, 13.25, 6.5], [13.25, 15, 5], [15, 16.5, 12.5], [16.5, 18, 8], [18, 20, 9.5], [20, 21.5, 8]]
export default function render() {
  const caps = TOPS.map(([a, b, y]) => snow(a + 0.05, b - 0.05, () => y, { up: 0.7, dn: 0.45, maxDn: 0.6, n: 10 }))
  return [
    ['defs', {}, [light(0, 2.5, 2, 13, 21.25), snowG(1, 4, 13)]],
    ...line2('M12 6.5V1.75', C.c3, 0.5, 'wm-k'),
    ['path', { d: 'M12.25 1.75L16 2.9L12.25 4.1Z', fill: C.c2, ...INK, 'stroke-width': 0.45, class: 'wm-k' }],
    ...body(WALL, C.c1),
    ['path', { d: 'M7.5 12.5V21M16.5 12.5V21M9 12.5V21M15 12.5V21', stroke: C.ink, 'stroke-width': 0.45, 'stroke-opacity': 0.6, class: 'wm-k' }],
    ['path', { d: WINDOWS, fill: C.shadow, ...INK, 'stroke-width': 0.4, class: 'wm-k' }],
    ...body(GATE, C.c3),
    ['path', { d: 'M12 15.9V21.25', stroke: C.ink, 'stroke-width': 0.4, class: 'wm-k' }],
    ...caps.flatMap(c => snowNodes(c, 1)),
    sparkle(20, 3.5, 1.4),
  ]
}

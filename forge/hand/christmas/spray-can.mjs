// forge/hand/christmas/spray-can.mjs — a tall cranberry aerosol can with a rounded shoulder, a gold collar and actuator with a side nozzle, a cream label band with a pine stripe, snow on the shoulders and a pine spray mist fanning out of the nozzle (replaces a squat gold flask that read as a pepper shaker).
const NAME = 'spray-can'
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
function snow(xa, xb, top, { up = 1.1, dn = 0.7, drips = [], ph = 0.7, maxDn = 1.2 } = {}) {
  const n = 24, U = [], L = []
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

const CAN = 'M6 11.5Q6 8 10 7.75Q14 8 14 11.5V20Q14 21.5 12.5 21.5H7.5Q6 21.5 6 20Z'
const LABEL = 'M6 13.25H14V17.75H6Z'
const COLLAR = rr(7.75, 6.25, 12.25, 8.25, 0.5)
const ACT = rr(8.5, 3, 11.5, 6.5, 0.75)
const NOZ = 'M11.5 4H13Q13.5 4 13.5 4.5V5Q13.5 5.5 13 5.5H11.5Z'
const MIST = [[15.75, 4.75, 0.7], [17.75, 3, 0.9], [18, 6.75, 0.9], [20.5, 1.75, 0.8], [20.75, 4.75, 1.15], [20.25, 8, 0.8]]
export default function render() {
  const top = x => 11.5 - 3.75 * Math.sqrt(Math.max(0, 1 - ((x - 10) / 4) ** 2))
  const cap = snow(6.2, 13.8, top, { up: 0.95, dn: 0.6, maxDn: 0.9 })
  return [
    ['defs', {}, [light(0, 6, 3, 14, 21.5), snowG(1, 6, 9.5)]],
    ...body(CAN, C.c1),
    ['path', { d: LABEL, fill: C.c4, class: 'wm-k' }],
    ['path', { d: 'M6 15.5H14', stroke: C.c2, 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: 'M6 13.25H14M6 17.75H14', stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: CAN, fill: url(0), class: 'wm-shine' }],
    ['path', { d: CAN, ...INK, class: 'wm-k' }],
    ...snowNodes(cap, 1),
    ...body(COLLAR, C.c3),
    ...body(NOZ, C.c4),
    ...body(ACT, C.c3),
    ['path', { d: MIST.map(([x, y, r]) => circ(x, y, r)).join(''), fill: C.c2, ...INK, 'stroke-width': 0.45, class: 'wm-s' }],
    ['path', { d: MIST.map(([x, y, r]) => circ(x - r * 0.3, y - r * 0.3, r * 0.3)).join(''), fill: C.shine, 'fill-opacity': 0.7, class: 'wm-s' }],
    sparkle(18.5, 17.5, 1.5),
  ]
}

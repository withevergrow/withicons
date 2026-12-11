// forge/hand/christmas/route.mjs — a pine start ring at the bottom left joined by a dashed pine trail to a cranberry map pin
// (cream hole, snow on its head) at the top right. Replaces the earlier thick green S-road with a heart-like pin that read as a snake.
// Roles: start + trail c2, pin c1, hole c4, outlines ink, snow shine->tint, sparkle accent. Motion: trail wm-a (fills along), stops wm-k.
import { C, num } from '../../styles/_christmas-core.mjs'

const id = n => `wg-christmas-${NAME}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const INK = { stroke: C.ink, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
const P = (a, b) => `${num(a)} ${num(b)}`
const poly = pts => 'M' + pts.map(([x, y]) => P(x, y)).join('L') + 'Z'
const circ = (cx, cy, r) => `M${P(cx - r, cy)}a${num(r)} ${num(r)} 0 1 0 ${num(2 * r)} 0a${num(r)} ${num(r)} 0 1 0 ${num(-2 * r)} 0z`
const rr = (x0, y0, x1, y1, r) => `M${P(x0 + r, y0)}H${num(x1 - r)}A${num(r)} ${num(r)} 0 0 1 ${P(x1, y0 + r)}V${num(y1 - r)}A${num(r)} ${num(r)} 0 0 1 ${P(x1 - r, y1)}H${num(x0 + r)}A${num(r)} ${num(r)} 0 0 1 ${P(x0, y1 - r)}V${num(y0 + r)}A${num(r)} ${num(r)} 0 0 1 ${P(x0 + r, y0)}Z`
const sparkle = (x, y, r) => { const q = r * 0.22; return ['path', { d: `M${P(x, y - r)}Q${P(x + q, y - q)} ${P(x + r, y)}Q${P(x + q, y + q)} ${P(x, y + r)}Q${P(x - q, y + q)} ${P(x - r, y)}Q${P(x - q, y - q)} ${P(x, y - r)}z`, fill: C.accent, stroke: C.ink, 'stroke-width': 0.28, 'stroke-linejoin': 'round', class: 'wm-deco' }] }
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

const NAME = 'route'
const TRAIL = 'M8.1 17.2C11 15.2 9.6 11.8 12.4 11.4C14.6 11.1 15.6 13 17 13.6'
const PIN = 'M17.5 13.4C16.1 11.6 13.6 9.8 13.6 6.8A3.9 3.9 0 0 1 21.4 6.8C21.4 9.8 18.9 11.6 17.5 13.4Z'
export default function render() {
  const top = x => 6.8 - Math.sqrt(Math.max(0, 4.2 * 4.2 - (x - 17.5) ** 2))
  const cap = snow(14.6, 20.4, top, { up: 1.05, dn: 0.7, drips: [[18.6, 0.45, 0.4]], maxDn: 1.1 })
  const dash = { 'stroke-dasharray': '1.6 1.6' }
  return [
    ['defs', {}, [light(0, 3, 2.5, 13, 21), snowG(1, 1.4, 3.8)]],
    ['path', { d: TRAIL, fill: 'none', stroke: C.ink, 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.14, class: 'wm-k' }],
    ['path', { d: TRAIL, fill: 'none', stroke: C.c2, 'stroke-width': 1.5, 'stroke-linecap': 'round', ...dash, class: 'wm-a' }],
    ['path', { d: circ(5.8, 18.6, 2.5), fill: C.c2, ...INK, class: 'wm-k' }],
    ['path', { d: circ(5.8, 18.6, 1), fill: C.c4, stroke: C.ink, 'stroke-width': 0.4, class: 'wm-k' }],
    ['path', { d: PIN, fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: circ(17.5, 6.9, 1.45), fill: C.c4, stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: PIN + circ(5.8, 18.6, 2.5), fill: url(0), class: 'wm-shine' }],
    ...snowNodes(cap, 1),
    sparkle(5.4, 5.6, 1.5),
  ]
}

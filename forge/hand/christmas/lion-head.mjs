// forge/hand/christmas/lion-head.mjs — a front-facing lion: a gold face with round ears, cream muzzle, ink nose and a calm
// mouth inside a scalloped cranberry mane, with snow only on top of the mane. Replaces the generated green wreath-like face.
// Roles: mane c1, face + ears c3, muzzle c4, features ink, snow shine->tint, sparkle accent. Motion: eyes wm-a (blink about 12,11).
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

const NAME = 'lion-head'
const CX = 12, CY = 12.5
const R = t => 7.95 + 1.15 * Math.pow(Math.abs(Math.cos(6 * t)), 0.55)
const MANE = Array.from({ length: 120 }, (_, i) => { const t = (i / 120) * 2 * Math.PI - Math.PI / 2 + Math.PI / 12; return [CX + R(t) * Math.cos(t), CY + R(t) * Math.sin(t)] })
// the highest point of the mane edge above x (scan the polygon's edges)
function maneTop(x) {
  let best = Infinity
  for (let i = 0; i < MANE.length; i++) {
    const [ax, ay] = MANE[i], [bx, by] = MANE[(i + 1) % MANE.length]
    if ((ax - x) * (bx - x) <= 0 && ax !== bx) { const y = ay + (by - ay) * (x - ax) / (bx - ax); if (y < best) best = y }
  }
  return best - 0.3
}
const FACE = circ(12, 13.2, 5.4)
const EARS = circ(7.7, 8.7, 1.75) + circ(16.3, 8.7, 1.75)
const NOSE = 'M10.85 13.55H13.15Q13.15 14.55 12 15.1Q10.85 14.55 10.85 13.55Z'
export default function render() {
  const cap = snow(8.6, 15.4, maneTop, { up: 1.2, dn: 0.8, drips: [[10.6, 0.45, 0.45], [13.8, 0.4, 0.35]], maxDn: 1.4 })
  return [
    ['defs', {}, [light(0, 4, 3.5, 12.5, 21.5), snowG(1, 2.4, 4.8)]],
    ['path', { d: poly(MANE), fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: circ(12, 13.2, 6.5), fill: C.shadow, 'fill-opacity': 0.28, class: 'wm-k' }],
    ['path', { d: EARS, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: circ(7.7, 8.7, 0.8) + circ(16.3, 8.7, 0.8), fill: C.c1, 'fill-opacity': 0.7, class: 'wm-k' }],
    ['path', { d: FACE, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: circ(10.85, 15.5, 1.45) + circ(13.15, 15.5, 1.45), fill: C.c4, stroke: C.ink, 'stroke-width': 0.4, class: 'wm-k' }],
    ['path', { d: 'M12 15V16.1M10.5 16.8Q11.3 17.4 12 16.1Q12.7 17.4 13.5 16.8', fill: 'none', stroke: C.ink, 'stroke-width': 0.55, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: NOSE, fill: C.ink, stroke: C.ink, 'stroke-width': 0.3, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: circ(9.9, 11.6, 0.8) + circ(14.1, 11.6, 0.8), fill: C.ink, class: 'wm-a' }],
    ['path', { d: circ(9.65, 11.35, 0.26) + circ(13.85, 11.35, 0.26), fill: C.shine, class: 'wm-a' }],
    ['path', { d: poly(MANE), fill: url(0), class: 'wm-shine' }],
    ...snowNodes(cap, 1),
    sparkle(20.6, 4, 1.5),
  ]
}

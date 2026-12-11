// forge/hand/christmas/fire-extinguisher.mjs — a cranberry fire extinguisher: a tall cylinder with a cream label band, a gold valve head and squeeze lever, a cream safety pin ring, and a separate pine hose ending in a gold nozzle beside the body; snow on the shoulders (replaces an all-green gas bottle where the hose merged into the body).
const NAME = 'fire-extinguisher'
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

const BODY = 'M7 11.75Q7 8.5 10.5 8.5Q14 8.5 14 11.75V20Q14 21.5 12.5 21.5H8.5Q7 21.5 7 20Z'
const VALVE = rr(9, 5.5, 12, 8.75, 0.5)
const HOSE = 'M12 6.75Q17.75 6.5 17.75 11V14.75'
const NOZZLE = 'M16.75 14.5H18.75L19.5 18.25Q19.6 18.75 19 18.75H16.5Q15.9 18.75 16 18.25Z'
export default function render() {
  const top = x => 11.75 - 3.25 * Math.sqrt(Math.max(0, 1 - ((x - 10.5) / 3.5) ** 2))
  const cap = snow(7.2, 13.8, top, { up: 0.95, dn: 0.55, maxDn: 0.9 })
  return [
    ['defs', {}, [light(0, 4, 3, 14, 21.5), snowG(1, 7, 10)]],
    ...line2(HOSE, C.c2, 1.4, 'wm-a'),
    ...body(NOZZLE, C.c3, 'wm-a'),
    ['path', { d: BODY, fill: C.c1, class: 'wm-k' }],
    ['path', { d: 'M7 14.25H14V17.5H7Z', fill: C.c4, class: 'wm-k' }],
    ['path', { d: 'M8.75 15.9H12.25', stroke: C.c1, 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M7 14.25H14M7 17.5H14', stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: BODY, fill: url(0), class: 'wm-shine' }],
    ['path', { d: BODY, ...INK, class: 'wm-k' }],
    ...snowNodes(cap, 1),
    ...line2('M8.25 3.75L13.75 4.5', C.c3, 1.1, 'wm-k'),
    ...body(VALVE, C.c3),
    ...line2(circ(7.25, 6.5, 0.9), C.c4, 0.55, 'wm-k'),
    sparkle(4, 4, 1.4),
  ]
}

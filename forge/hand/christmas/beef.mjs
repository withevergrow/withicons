// forge/hand/christmas/beef.mjs — a cranberry steak with a cream fat rim, a round cream bone and pale marbling,
// outlined in ink with a holly sprig on the rim. Replaces the generated white lump that read as a plate or a cloud.
// Roles: meat c1, fat rim + bone + marbling c4, outlines ink, holly c2/c1, sparkle accent. Motion: whole steak breathes.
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

const NAME = 'beef'
const OUT = 'M4.2 10.4C4.2 6.6 7.9 4.3 12.2 4.6C16.8 4.9 20.4 7.4 19.9 11.8C19.5 15.4 16.8 16.9 14.4 18C12.1 19 10.6 20.6 8 20.4C5.4 20.2 4.2 17.8 4.5 15C4.7 13.4 4.2 12.2 4.2 10.4Z'
const MEAT = 'M5.8 10.5C5.8 7.6 8.7 6 12.1 6.2C15.8 6.5 18.5 8.3 18.2 11.6C18 14.3 15.9 15.4 13.8 16.4C11.8 17.3 10.5 18.8 8.3 18.7C6.6 18.6 6 17 6.2 15C6.4 13.4 5.8 12.3 5.8 10.5Z'
export default function render() {
  return [
    ['defs', {}, [light(0, 4, 4.5, 12.5, 20.5)]],
    ['path', { d: OUT, fill: C.c4, ...INK, class: 'wm-k' }],
    ['path', { d: MEAT, fill: C.c1, ...INK, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: 'M12.4 9.3Q14.6 8.5 16.4 10.3M11.6 13.7Q13.6 12.7 15.6 13.5M8.4 15.6Q9.8 14.9 11 15.9', fill: 'none', stroke: C.c4, 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-opacity': 0.75, class: 'wm-k' }],
    ['path', { d: circ(9.4, 10.6, 1.8), fill: C.c4, ...INK, 'stroke-width': 0.5, class: 'wm-k' }],
    ['path', { d: circ(9.4, 10.6, 0.7), fill: C.shadow, 'fill-opacity': 0.55, class: 'wm-k' }],
    ['path', { d: OUT, fill: url(0), class: 'wm-shine' }],
    ...holly(13, 4.7),
    sparkle(20.4, 4.2, 1.5),
  ]
}

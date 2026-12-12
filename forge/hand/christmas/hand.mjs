// forge/hand/christmas/hand.mjs — an open raised hand: a gold palm with four separate rounded fingers and a thumb, a soft
// palm crease and a small snow patch on the middle fingertip. Replaces the generated flat green mitten.
// Roles: hand c3, outline + finger gaps ink, snow shine->tint, sparkle accent. Motion: the whole hand waves from 11,21.5.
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

const NAME = 'hand'
const cap2 = (x0, x1, y0, y1) => { const r = (x1 - x0) / 2; return `M${P(x0, y1)}V${num(y0 + r)}A${num(r)} ${num(r)} 0 0 1 ${P(x1, y0 + r)}V${num(y1)}Z` }
const FINGERS = cap2(6.6, 8.8, 5.6, 14) + cap2(9.5, 11.7, 3.4, 14) + cap2(12.4, 14.6, 4.2, 14) + cap2(15.3, 17.3, 6.8, 14)
const PALM = 'M6.6 11H17.3V16.6C17.3 19.5 15.4 21.5 12.6 21.5H11.2C8.6 21.5 6.6 19.6 6.6 16.9Z'
const THUMB = 'M7.6 16.6L4.4 12.4'
export default function render() {
  const top = x => 4.5 - Math.sqrt(Math.max(0, 1.7 * 1.7 - (x - 10.6) ** 2))
  const cap = snow(9.3, 11.9, top, { up: 0.95, dn: 0.55, maxDn: 0.9 })
  const all = FINGERS + PALM
  return [
    ['defs', {}, [light(0, 4, 3, 13, 21.5), snowG(1, 1.8, 3.8)]],
    // ink underlay: one outline for the whole hand, and ink in the gaps between the fingers
    ['path', { d: all, fill: C.ink, stroke: C.ink, 'stroke-width': 1.2, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: THUMB, fill: 'none', stroke: C.ink, 'stroke-width': 3.7, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: THUMB, fill: 'none', stroke: C.c3, 'stroke-width': 2.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: all, fill: C.c3, class: 'wm-k' }],
    ['path', { d: THUMB, fill: 'none', stroke: url(0), 'stroke-width': 2.5, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: all, fill: url(0), class: 'wm-shine' }],
    ['path', { d: 'M9.4 17.4Q11.6 19 14.6 16.8', fill: 'none', stroke: C.ink, 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.45, class: 'wm-k' }],
    ...snowNodes(cap, 1),
    sparkle(20.4, 5, 1.5),
  ]
}

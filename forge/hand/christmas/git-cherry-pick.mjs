// forge/hand/christmas/git-cherry-pick.mjs — a pine branch line with two small cream commits and a gold target commit; a cranberry cherry on a stem with a holly-green leaf is lifted above it and a short gold arrow curves from the cherry down onto the target (replaces a cherry and arrow that collided with the branch).
const NAME = 'git-cherry-pick'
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

const BRANCH = 'M2.75 18H21.25'
const ARROW = 'M10 7.5Q12.5 7.5 12.5 11'
const HEAD = 'M10.75 11.25H14.25L12.5 13.75Z'
export default function render() {
  return [
    ['defs', {}, [light(0, 3, 3, 14, 21)]],
    ...line2(BRANCH, C.c2, 1.6, 'wm-k'),
    ...body(circ(5, 18, 1.5) + circ(19, 18, 1.5), C.c4),
    ...body(circ(12.5, 18, 2.4), C.c3, 'wm-a'),
    ...line2(ARROW, C.c3, 1.3, 'wm-s'),
    ['path', { d: HEAD, fill: C.c3, ...INK, class: 'wm-s' }],
    // the cherry: stem, leaf, fruit
    ...line2('M6.5 6Q6.75 3.75 8.75 2.25', C.c2, 0.7, 'wm-s'),
    ['path', { d: 'M8.5 2.5Q10.75 1.25 11.75 3Q9.75 4.25 8.5 2.5Z', fill: C.c2, ...INK, 'stroke-width': 0.45, class: 'wm-s' }],
    ...body(circ(6, 9, 3), C.c1, 'wm-s'),
    ['path', { d: circ(4.9, 7.9, 0.75), fill: C.shine, 'fill-opacity': 0.8, class: 'wm-shine' }],
    sparkle(19, 6.5, 1.5),
  ]
}

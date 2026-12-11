// forge/hand/christmas/pinata.mjs — a chunky donkey pinata hanging on a cream rope: a gold body with cranberry and pine fringe rows, a gold head with tall ears looking right, two sturdy cranberry legs, a tasselled tail and snow on its back (replaces a dark pine outline donkey whose legs and body merged).
const NAME = 'pinata'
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

const BODY = rr(4.5, 10.25, 16.5, 15.75, 1.75)
const NECK = 'M13 11L14.5 6.5H18L16.75 11.25Z'
const HEAD = rr(14.25, 4.5, 21.5, 9, 2)
const EARS = 'M15.25 5L14.75 1.75Q15.5 1 16.25 1.75L16.75 5ZM17.25 5L17.25 2Q18 1.25 18.75 2L18.75 5Z'
const LEGS = rr(5.5, 14.5, 7.75, 20.75, 0.75) + rr(12.75, 14.5, 15, 20.75, 0.75)
const zig = (y, x0, x1) => { const pts = []; for (let x = x0, k = 0; x <= x1 + 1e-6; x += 0.75, k++) pts.push(P(x, y + (k % 2 ? 0.5 : -0.5))); return 'M' + pts.join('L') }
export default function render() {
  const cap = snow(5, 13.2, () => 10.25, { up: 1, dn: 0.55, maxDn: 0.9, drips: [[7, 0.45, 0.35]] })
  return [
    ['defs', {}, [light(0, 3, 1, 14, 21), snowG(1, 8.5, 11.5)]],
    ...line2('M9 1.75V10', C.c4, 0.7, 'wm-k'),
    ...line2('M4.75 11.75Q2.75 12.25 3 15', C.c1, 0.8, 'wm-a'),
    ['path', { d: 'M2.25 14.75H3.75L3.5 16.75H2.5Z', fill: C.c2, ...INK, 'stroke-width': 0.45, class: 'wm-a' }],
    ...body(LEGS, C.c1, 'wm-a'),
    ['path', { d: 'M5.5 19.75H7.75M12.75 19.75H15', stroke: C.c3, 'stroke-width': 1, class: 'wm-a' }],
    ...body(EARS, C.c3, 'wm-a'),
    ...body(NECK + HEAD, C.c3, 'wm-a'),
    ...body(BODY, C.c3, 'wm-a'),
    ['path', { d: zig(12.6, 5, 16) , fill: 'none', stroke: C.c1, 'stroke-width': 0.9, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: zig(14.5, 5, 16), fill: 'none', stroke: C.c2, 'stroke-width': 0.9, 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: 'M14.75 6.75L17.25 9', fill: 'none', stroke: C.c1, 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: circ(18.75, 6.25, 0.6), fill: C.ink, class: 'wm-a' }],
    ...snowNodes(cap, 1),
    sparkle(20.5, 14.5, 1.4),
  ]
}

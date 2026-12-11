// forge/hand/christmas/cricket.mjs — a gold cricket bat held diagonally (cranberry grip wrapped in ink at the top right,
// rounded toe at the bottom left, a ridge down the blade, a little snow on its upper edge) with a cranberry ball and cream
// seam at its foot. Replaces the generated pale bat that read as a bone or a pill.
// Roles: blade c3, grip c1 with ink wraps, ball c1, seam c4, snow shine->tint, sparkle accent. Motion: ball wm-a (bounce).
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
// a shape laid along an axis: u runs from the origin O along the unit direction D, v across it (+v = D rotated clockwise)
const along = (O, D) => (u, v) => [O[0] + u * D[0] - v * D[1], O[1] + u * D[1] + v * D[0]]
// a rounded end cap: half circle of radius r about axis point u0, on the side s (+1 forward, -1 backward)
const capPts = (M, u0, r, s, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 + (Math.PI * i) / n; return M(u0 + s * r * Math.cos(a), s * r * Math.sin(a)) })

const NAME = 'cricket'
const S2 = Math.SQRT1_2
const M = along([20.1, 3.9], [-S2, S2])
const W = 2.1, HW = 0.8, U0 = 4.4, U1 = 5.6, UT = 19.6, RT = 1.4
const BLADE = [M(U0, -HW), M(U1, -W), ...Array.from({ length: 7 }, (_, i) => { const a = (Math.PI / 2) * (i / 6); return M(UT - RT + RT * Math.sin(a), -W + RT - RT * Math.cos(a)) }),
  ...Array.from({ length: 7 }, (_, i) => { const a = (Math.PI / 2) * (i / 6); return M(UT - RT + RT * Math.cos(a), W - RT + RT * Math.sin(a)) }), M(U1, W), M(U0, HW)]
const GRIP = [...capPts(M, 0.8, HW, -1).reverse(), M(U0 + 0.3, HW), M(U0 + 0.3, -HW)]
const WRAPS = [1.5, 2.4, 3.3].map(u => { const a = M(u, -HW), b = M(u + 0.45, HW); return `M${P(...a)}L${P(...b)}` }).join('')
const BALL = circ(17.3, 17.3, 2.35)
export default function render() {
  const cap = []
  const n = 20, ua = 8.5, ub = 15.5
  for (let i = 0; i <= n; i++) { const t = i / n, e = Math.pow(Math.sin(Math.PI * t), 0.5); cap.push(M(ua + (ub - ua) * t, W + 0.3 + 0.95 * e)) }
  for (let i = n; i >= 0; i--) { const t = i / n, e = Math.pow(Math.sin(Math.PI * t), 0.5); cap.push(M(ua + (ub - ua) * t, W + 0.3 - 0.6 * e * (1 + 0.2 * Math.sin(t * 9)))) }
  const R = (a, b) => `M${P(...M(a, 0))}L${P(...M(b, 0))}`
  return [
    ['defs', {}, [light(0, 3, 4, 13, 21), snowG(1, 6, 13)]],
    ['path', { d: poly(BLADE), fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: R(7, 18.2), fill: 'none', stroke: C.shadow, 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-opacity': 0.35, class: 'wm-k' }],
    ['path', { d: poly(GRIP), fill: C.c1, ...INK, class: 'wm-k' }],
    ['path', { d: WRAPS, fill: 'none', stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: poly(BLADE) + poly(GRIP), fill: url(0), class: 'wm-shine' }],
    ...snowNodes(cap, 1),
    // the ball
    ['path', { d: BALL, fill: C.c1, ...INK, class: 'wm-a' }],
    ['path', { d: 'M15.65 15.65Q17.3 17.9 18.95 18.95', fill: 'none', stroke: C.c4, 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: BALL, fill: url(0), class: 'wm-shine' }],
    ['path', { d: circ(16.5, 16.3, 0.45), fill: C.shine, 'fill-opacity': 0.85, class: 'wm-shine' }],
    sparkle(5.2, 5.4, 1.5),
  ]
}

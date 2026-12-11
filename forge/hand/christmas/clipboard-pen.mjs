// forge/hand/christmas/clipboard-pen.mjs — the christmas clipboard (pine board, cream ruled sheet, gold clip with a little
// snow) with a slim cranberry pencil laid diagonally in front at the lower right, its cream wood and ink lead pointing down-left.
// Replaces the generated drawing whose candy-cane clip, snow, lines and a big pen blob overlapped into clutter.
// Roles: board c2, paper c4, clip + ferrule c3, pencil c1, lines ink, snow shine->tint. Motion: clip + lines wm-a, pencil wm-s (wiggle about 13,21).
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

const NAME = 'clipboard-pen'
const BOARD = rr(3.5, 4.5, 17, 21.5, 2.2)
const PAPER = rr(5.5, 7, 15, 19.5, 1)
const CLIP = 'M7.4 7V4.1A1.7 1.7 0 0 1 9.1 2.4H11.4A1.7 1.7 0 0 1 13.1 4.1V7Z'
const SLOT = rr(8.9, 4.4, 11.6, 5.5, 0.55)
const S2 = Math.SQRT1_2
const M = along([12.9, 21.1], [S2, -S2])
const HW = 1.25
const LEAD = [M(0, 0), M(1.1, -0.45), M(1.1, 0.45)]
const WOOD = [M(0, 0), M(2.9, -HW), M(2.9, HW)]
const BODY = [M(2.9, -HW), M(9.6, -HW), M(9.6, HW), M(2.9, HW)]
const FERRULE = [M(9.6, -HW), M(10.7, -HW), M(10.7, HW), M(9.6, HW)]
const ERASER = [M(10.7, -HW), ...capPts(M, 11.2, HW, 1).slice(1, -1), M(10.7, HW)]
export default function render() {
  const cap = snow(8.1, 12.4, () => 2.4, { up: 1, dn: 0.7, drips: [[11.4, 0.5, 0.45]] })
  const lines = { fill: 'none', stroke: C.ink, 'stroke-width': 1, 'stroke-linecap': 'round', 'stroke-opacity': 0.55, class: 'wm-a' }
  const pen = poly(WOOD) + poly(BODY) + poly(FERRULE) + poly(ERASER)
  const ridge = `M${P(...M(3.2, 0))}L${P(...M(9.4, 0))}`
  return [
    ['defs', {}, [light(0, 3.5, 2.4, 12, 21.5), snowG(1, 1.2, 3.4)]],
    ['path', { d: BOARD, fill: C.c2, ...INK, class: 'wm-k' }],
    ['path', { d: PAPER, fill: C.c4, ...INK, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: 'M7.7 10.8H12.8M7.7 13.6H12.8M7.7 16.4H10.4', ...lines }],
    ['path', { d: BOARD, fill: url(0), class: 'wm-shine' }],
    ['path', { d: CLIP, fill: C.c3, ...INK, class: 'wm-a' }],
    ['path', { d: SLOT, fill: C.ink, class: 'wm-a' }],
    ['path', { d: CLIP, fill: url(0), class: 'wm-shine' }],
    ...snowNodes(cap, 1),
    // the pencil
    ['path', { d: pen, fill: 'none', stroke: C.ink, 'stroke-width': 1.5, 'stroke-linejoin': 'round', class: 'wm-s' }],
    ['path', { d: poly(BODY), fill: C.c1, class: 'wm-s' }],
    ['path', { d: poly(ERASER), fill: C.c4, class: 'wm-s' }],
    ['path', { d: poly(FERRULE), fill: C.c3, class: 'wm-s' }],
    ['path', { d: poly(WOOD), fill: C.c4, class: 'wm-s' }],
    ['path', { d: poly(LEAD), fill: C.ink, class: 'wm-s' }],
    ['path', { d: poly(FERRULE) + poly(WOOD), fill: 'none', stroke: C.ink, 'stroke-width': 0.4, 'stroke-linejoin': 'round', class: 'wm-s' }],
    ['path', { d: ridge, fill: 'none', stroke: C.shadow, 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.35, class: 'wm-s' }],
    ['path', { d: poly(BODY), fill: url(0), class: 'wm-shine' }],
    sparkle(20.2, 4.4, 1.5),
  ]
}

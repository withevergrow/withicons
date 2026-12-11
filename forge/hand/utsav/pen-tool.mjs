// utsav pen-tool: a vector pen nib pointing down-left, a broad marigold nib with a plum slit and a cream breather hole, a slim rani-pink collar and a marigold holder, plus a gold sparkle.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_utsav-sfield.mjs'
import { C, U, loopsD, discD, num } from '../../styles/_utsav-core.mjs'

const INK = { stroke: C.ink, 'stroke-width': U.INK, 'stroke-linejoin': 'round' }
const r2 = v => Math.round(v * 100) / 100
// the rings of a path set `k` inward (anything thinner than 2 * U.GOLD_MIN dropped)
function inset(d, k) {
  const M = F.region(parsePath(d, 0.1).map(s => s.pts), k + 1.5)
  for (let i = 0; i < M.length; i++) M[i] += k
  return F.trace(F.open(M, U.GOLD_MIN), 0.04, 0.6)
}
// the style's fine gold double line inside a broad shape
function trim(d, cls = 'wm-shine') {
  const g = inset(d, U.GOLD_IN)
  return g.length ? [['path', { d: loopsD(g), fill: 'none', stroke: C.edge, 'stroke-width': U.GOLD_W, 'stroke-linejoin': 'round', class: cls }]] : []
}
const grad = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]
// a two-layer rod: ink under a coloured core
const rod = (d, col, w, cls) => [['path', { d, stroke: C.ink, 'stroke-width': r2(w + 2 * U.INK), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }], ['path', { d, stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]]
const inkLine = (d, w, cls = 'wm-k') => ['path', { d, stroke: C.ink, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]
const K = Math.SQRT1_2
// nib axis from the tip (3.5, 20.5) up-right; v runs across it
const P = (u, v) => num(3.5 + K * (u + v)) + ' ' + num(20.5 + K * (v - u))
const NIB = `M${P(0, 0)}C${P(2.5, -1.5)} ${P(6, -4)} ${P(9, -5)}L${P(11.75, -4.25)}L${P(11.75, 4.25)}L${P(9, 5)}C${P(6, 4)} ${P(2.5, 1.5)} ${P(0, 0)}Z`
const box = (u0, u1, w) => `M${P(u0, -w)}L${P(u1, -w)}L${P(u1, w)}L${P(u0, w)}Z`
const HOLD = box(15.25, 19.75, 4.5)
const sparkle = (x, y, r) => `M${num(x)} ${num(y - r)}Q${num(x)} ${num(y)} ${num(x + r)} ${num(y)}Q${num(x)} ${num(y)} ${num(x)} ${num(y + r)}Q${num(x)} ${num(y)} ${num(x - r)} ${num(y)}Q${num(x)} ${num(y)} ${num(x)} ${num(y - r)}Z`

export default function render(icon) {
  const n = (icon && icon.name) || 'pen-tool'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 5, 9, 15, 19)]],
    ['path', { d: HOLD, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(HOLD, 'wm-shine'),
    ['path', { d: box(12.5, 14.5, 3.5), fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: NIB, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(NIB, 'wm-shine'),
    inkLine(`M${P(0.9, 0)}L${P(5.4, 0)}`, 0.9),
    ['path', { d: discD(3.5 + K * 6.9, 20.5 - K * 6.9, 1.3), fill: C.shine, ...INK, 'stroke-width': 0.85, class: 'wm-k' }],
    ['path', { d: sparkle(5.5, 6, 2), fill: C.accent, ...INK, 'stroke-width': 0.5, class: 'wm-deco' }],
  ]
}

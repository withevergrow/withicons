// utsav kayak: a long pointed marigold kayak with a dark cockpit, a straight paddle with two rani-pink blades crossing it, and a teal ripple of water underneath.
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
const HULL = 'M1.5 13.25Q12 11 22.5 13.25Q20.25 17.25 12 17.25Q3.75 17.25 1.5 13.25Z'
// an ellipse of radii rx, ry at angle deg (an arc pair, baked)
function ell(cx, cy, rx, ry, deg) {
  const a = deg * Math.PI / 180, dx = rx * Math.cos(a), dy = rx * Math.sin(a)
  return `M${num(cx - dx)} ${num(cy - dy)}A${num(rx)} ${num(ry)} ${deg} 1 0 ${num(cx + dx)} ${num(cy + dy)}A${num(rx)} ${num(ry)} ${deg} 1 0 ${num(cx - dx)} ${num(cy - dy)}Z`
}
const ANG = 46
const BLADES = ell(5.15, 4.9, 2.5, 1.2, ANG) + ell(18.85, 19.15, 2.5, 1.2, ANG)

export default function render(icon) {
  const n = (icon && icon.name) || 'kayak'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 12, 11.5, 12, 17.5)]],
    ['path', { d: 'M2.5 20.25Q4.25 19.25 6 20.25T9.5 20.25M14.5 20.25Q16.25 19.25 18 20.25T21.5 20.25', stroke: C.c4, 'stroke-width': 0.75, 'stroke-linecap': 'round', class: 'wm-deco' }],
    ['path', { d: HULL, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ['path', { d: 'M3.75 13.9Q12 15.9 20.25 13.9', stroke: C.edge, 'stroke-width': U.GOLD_W, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['ellipse', { cx: 12, cy: 12.6, rx: 2.75, ry: 1.15, fill: C.ink, ...INK, class: 'wm-k' }],
    ...rod('M6.25 6L17.75 18', C.accent, 0.95, 'wm-a'),
    ['path', { d: BLADES, fill: C.c3, ...INK, class: 'wm-a' }],
  ]
}

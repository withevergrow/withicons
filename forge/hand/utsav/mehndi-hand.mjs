// utsav mehndi-hand: an open marigold palm with four straight fingers and a thumb, henna-dyed plum fingertips, a bold henna mandala with a rani-pink centre and dot rings on the fingers.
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
// a finger: a capsule from its tip down into the palm
const finger = (x0, x1, top) => { const r = (x1 - x0) / 2; return `M${num(x0)} 14V${num(top + r)}A${num(r)} ${num(r)} 0 0 1 ${num(x1)} ${num(top + r)}V14Z` }
const cap = (x0, x1, top) => { const r = (x1 - x0) / 2; return `M${num(x0)} ${num(top + r + 0.35)}V${num(top + r)}A${num(r)} ${num(r)} 0 0 1 ${num(x1)} ${num(top + r)}V${num(top + r + 0.35)}Z` }
const FINGERS = [[7.75, 10.75, 4.5], [10.75, 13.75, 2.5], [13.75, 16.75, 3.5], [16.75, 19.75, 6.5]]
const PALM = 'M7.75 12H19.75V16.25C19.75 19.4 17.75 21.75 14.75 21.75H12.75C10 21.75 7.75 19.6 7.75 16.75Z'
const THUMB = [[9.5, 17.25], [4.75, 12]]
// the thumb's dyed tip: a half disc at the thumb end, facing along the thumb
const TR = 1.65, TL = Math.hypot(4.75 - 9.5, 12 - 17.25), TX = (4.75 - 9.5) / TL, TY = (12 - 17.25) / TL
const tq = (a, b) => num(4.75 + a * TX - b * TY) + ' ' + num(12 + a * TY + b * TX)
const TCAP = `M${tq(-0.35, -TR)}L${tq(0, -TR)}A${TR} ${TR} 0 0 1 ${tq(0, TR)}L${tq(-0.35, TR)}Z`

export default function render(icon) {
  const n = (icon && icon.name) || 'mehndi-hand'
  const g = `wg-utsav-${n}-0`
  let fd = '', cd = '', dots = ''
  for (const [a, b, t] of FINGERS) { fd += finger(a, b, t); cd += cap(a, b, t); dots += discD((a + b) / 2, t + 4.6, 0.42) }
  const P = F.region(parsePath(PALM, 0.05).map(s => s.pts), 3)
  F.region(parsePath(fd, 0.05).map(s => s.pts), 3, P)
  F.strokes([{ pts: THUMB, closed: false }], 3.3, 3, P)
  const palm = loopsD(F.trace(P, 0.03))
  dots += discD(6.9, 14.75, 0.42)
  const cx = 13.8, cy = 16.6
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; dots += discD(cx + 3.05 * Math.cos(a), cy + 3.05 * Math.sin(a), 0.42) }
  return [
    ['defs', {}, [grad(g, 9, 4, 15, 21.5)]],
    ['path', { d: palm, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ['path', { d: cd, fill: C.ink, class: 'wm-a' }],
    inkLine('M10.75 5.5V11.5M13.75 5V11.5M16.75 7.5V11.5', U.INK),
    ['path', { d: TCAP, fill: C.ink, class: 'wm-a' }],
    ['circle', { cx, cy, r: 1.85, stroke: C.ink, 'stroke-width': 0.8, class: 'wm-a' }],
    ['path', { d: discD(cx, cy, 0.85), fill: C.c3, ...INK, 'stroke-width': 0.5, class: 'wm-a' }],
    ['path', { d: dots, fill: C.ink, class: 'wm-a' }],
  ]
}

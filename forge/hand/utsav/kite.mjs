// utsav kite: a patang diamond kite split into marigold and rani-pink quarters by a bold cross spar, with a swaying string tail carrying two gold bows.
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
const T = [12, 1.75], L = [4.5, 8.25], R = [19.5, 8.25], B = [12, 16.25], M = [12, 8.25]
const p = a => num(a[0]) + ' ' + num(a[1])
const tri = (a, b, c) => `M${p(a)}L${p(b)}L${p(c)}Z`
const KITE = `M${p(T)}L${p(R)}L${p(B)}L${p(L)}Z`
const bow = (x, y) => `M${num(x)} ${num(y)}L${num(x - 2)} ${num(y - 1.25)}V${num(y + 1.25)}ZM${num(x)} ${num(y)}L${num(x + 2)} ${num(y - 1.25)}V${num(y + 1.25)}Z`

export default function render(icon) {
  const n = (icon && icon.name) || 'kite'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 6, 3, 16, 16)]],
    inkLine('M12 16.25C14 17.5 10 19.5 12 20.75S12.5 22.25 12.75 22.5', 0.8, 'wm-s'),
    ['path', { d: bow(12.05, 18.6) + bow(12.4, 21.6), fill: C.accent, ...INK, class: 'wm-s' }],
    ['path', { d: KITE, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ['path', { d: tri(T, R, M) + tri(B, L, M), fill: C.c3, class: 'wm-k' }],
    ...trim(KITE, 'wm-shine'),
    inkLine(`M${p(T)}V16.25M${p(L)}H19.5`, 0.95),
    ['path', { d: KITE, fill: 'none', ...INK, class: 'wm-k' }],
    ['path', { d: discD(12, 8.25, 1.05), fill: C.accent, ...INK, class: 'wm-k' }],
  ]
}

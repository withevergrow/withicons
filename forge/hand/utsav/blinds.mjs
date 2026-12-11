// utsav blinds: a window blind seen from the front, a teal head rail over five thin even marigold slats with the dark window glass showing in the gaps, a rani-pink bottom rail and a cord on the right ending in a pink pull.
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
const RAIL = 'M3.5 2.5H20.5A1.25 1.25 0 0 1 20.5 5H3.5A1.25 1.25 0 0 1 3.5 2.5Z'
const slat = y => `M3.75 ${y}H17.25A.8 .8 0 0 1 17.25 ${r2(y + 1.6)}H3.75A.8 .8 0 0 1 3.75 ${y}Z`
const SLATS = [6.25, 9.15, 12.05, 14.95].map(slat).join('')
const BOTTOM = 'M3.75 17.75H17.25A1 1 0 0 1 17.25 19.75H3.75A1 1 0 0 1 3.75 17.75Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'blinds'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 8, 6, 13, 19)]],
    ['path', { d: 'M4.5 4.5H16.5V18.5H4.5Z', fill: C.ink, ...INK, class: 'wm-k' }],
    ['path', { d: 'M10.5 4.5V18.5', stroke: C.c4, 'stroke-width': 0.6, class: 'wm-k' }],
    ...rod('M20 5V15', C.edge, 0.45, 'wm-k'),
    ['path', { d: 'M20 14.5C21.05 14.5 21.25 15.5 21.25 17.25V18.5A1.25 1.25 0 0 1 18.75 18.5V17.25C18.75 15.5 18.95 14.5 20 14.5Z', fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: SLATS, fill: `url(#${g})`, ...INK, class: 'wm-a' }],
    ['path', { d: BOTTOM, fill: C.c3, ...INK, class: 'wm-a' }],
    ['path', { d: RAIL, fill: C.c4, ...INK, class: 'wm-k' }],
    ['path', { d: 'M4 3.75H17', stroke: C.edge, 'stroke-width': U.GOLD_W, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}

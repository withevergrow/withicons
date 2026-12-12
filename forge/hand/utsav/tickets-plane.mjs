// utsav tickets-plane: a marigold boarding pass with round side notches, a gold perforation before the stub and one large cream airplane flying right across the main panel.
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
const TICKET = 'M3.5 5.5H20.5Q22 5.5 22 7V10A2 2 0 0 0 22 14V17Q22 18.5 20.5 18.5H3.5Q2 18.5 2 17V14A2 2 0 0 0 2 10V7Q2 5.5 3.5 5.5Z'
const PLANE = 'M14.25 12C14.25 11.3 13.6 11.1 13 11.1H10.6L8 7.5H6.9L8.4 11.1H6.2L5.1 9.75H4.3L5 12L4.3 14.25H5.1L6.2 12.9H8.4L6.9 16.5H8L10.6 12.9H13C13.6 12.9 14.25 12.7 14.25 12Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'tickets-plane'
  const g = `wg-utsav-${n}-0`
  let perf = ''
  for (let y = 7.25; y <= 16.8; y += 1.5) perf += discD(16.5, y, 0.32)
  return [
    ['defs', {}, [grad(g, 9, 5.5, 14, 18.5)]],
    ['path', { d: TICKET, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(TICKET, 'wm-shine'),
    ['path', { d: perf, fill: C.ink, class: 'wm-k' }],
    ['path', { d: 'M18.5 9.5H20M18.5 12H20M18.5 14.5H20', stroke: C.c3, 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: PLANE, fill: C.shine, ...INK, class: 'wm-s' }],
  ]
}

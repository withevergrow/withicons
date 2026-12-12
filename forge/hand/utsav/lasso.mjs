// utsav lasso: a heavy marigold rope tied into a closed oval loop, a rani-pink knot where the loop closes and a trailing rope tail with a teal whipping near its end.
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
// loop: ellipse centred (13.25, 8.25), rx 8, ry 4.75, opened at the knot (7.6, 11.6)
const LOOP = 'M7.6 11.6C4 9.75 5 3.5 13.25 3.5C21.25 3.5 21.25 13 13.25 13C11 13 9 12.5 7.6 11.6'
const TAIL = 'M7.6 11.6C5.25 13.5 9 15.75 8.25 18.25C7.75 20 6 20.5 4.75 20.25'

export default function render(icon) {
  return [
    ...rod(TAIL, C.c1, 1.7, 'wm-k'),
    ...rod(LOOP, C.c1, 1.7, 'wm-k'),
    ['path', { d: 'M8.5 4.9L9.4 5.85M11.85 3.75L12.6 4.85M15.6 3.85L16.1 5M19.1 6.1L19.1 7.25M18 11.1L17.4 12.1M14.1 12.2L13.8 13.35M10.6 12.25L10.5 13.4', stroke: C.edge, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: 'M7.9 14.3L8.95 14.9M8.4 16.65L9.4 17.05', stroke: C.edge, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: 'M5.85 19.15L7.15 19.55A0.6 0.6 0 0 1 7.5 20.3L7.2 21.1A0.6 0.6 0 0 1 6.45 21.4L5.2 20.95A0.6 0.6 0 0 1 4.85 20.2L5.1 19.45A0.6 0.6 0 0 1 5.85 19.15Z', fill: C.c4, ...INK, class: 'wm-k' }],
    ['path', { d: 'M6.2 10.7L8.6 10.2A0.9 0.9 0 0 1 9.6 11L9.75 12.2A0.9 0.9 0 0 1 9 13.2L6.6 13.6A0.9 0.9 0 0 1 5.6 12.8L5.45 11.6A0.9 0.9 0 0 1 6.2 10.7Z', fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: 'M7 10.6L7.35 13.45M8.25 10.35L8.55 13.25', stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-k' }],
  ]
}

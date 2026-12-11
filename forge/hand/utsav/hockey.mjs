// utsav hockey: an ice hockey stick leaning in from the top right, a marigold shaft with a pink tape grip down to a wide curved blade, with a teal puck sitting right at the blade.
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
const BLADE = 'M8.25 14.75L11.25 16.25L10 19.5Q9.6 20.5 8.5 20.5H4Q2.25 20.5 2.25 18.75Q2.25 17.25 3.75 17.25H7.5Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'hockey'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 4, 15, 9, 21)]],
    ...rod('M16.75 3L9.5 16.5', C.c1, 1.9, 'wm-k'),
    ...rod('M16.75 3L15.25 5.8', C.c3, 1.9, 'wm-k'),
    ['path', { d: BLADE, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ['path', { d: 'M4.25 17.25L3.6 20.4M5.6 17.25L5 20.5', stroke: C.c3, 'stroke-width': 0.75, class: 'wm-k' }],
    ['path', { d: 'M15.5 3.75L10.4 13.25', stroke: C.shine, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: 'M12.5 18.75V19.25A2.5 1 0 0 0 17.5 19.25V18.75', fill: C.ink, ...INK, class: 'wm-a' }],
    ['path', { d: 'M12.5 18.75A2.5 1 0 0 1 17.5 18.75V19.75A2.5 1 0 0 1 12.5 19.75Z', fill: C.c4, ...INK, class: 'wm-a' }],
    ['ellipse', { cx: 15, cy: 18.75, rx: 2.5, ry: 1, fill: C.c4, ...INK, class: 'wm-a' }],
    ['path', { d: 'M19.25 17.25H21.25M19.75 19.25H21.75', stroke: C.accent, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-deco' }],
  ]
}

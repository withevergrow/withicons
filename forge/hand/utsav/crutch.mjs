// utsav crutch: a forearm crutch, a marigold open cuff on an angled upper shaft, a rani-pink hand grip sticking out at mid height, a straight lower shaft with cream adjustment holes and a pink rubber foot.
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
const CUFF = 'M6.25 2.5Q6.25 6.5 9.5 6.5H10Q13.25 6.5 13.25 2.5H11.5Q11.5 4.75 9.75 4.75Q8 4.75 8 2.5Z'
const TIP = 'M11 18.5H13.5V20.5Q13.5 21.5 12.5 21.5H12Q11 21.5 11 20.5Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'crutch'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 7, 2.5, 12, 7)]],
    ...rod('M9.75 6L12.25 10.5V19', C.c1, 1.8, 'wm-k'),
    ['path', { d: 'M12.25 13.75h.01M12.25 15.5h.01M12.25 17.25h.01', stroke: C.shine, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ...rod('M12.25 10.5H17.25', C.c3, 1.7, 'wm-k'),
    ['path', { d: CUFF, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ['path', { d: TIP, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: 'M11 20H13.5', stroke: C.ink, 'stroke-width': 0.45, class: 'wm-k' }],
  ]
}

// utsav face-mask: a pleated marigold surgical mask seen from the front, three bold pleat folds, a gold nose wire and rani-pink ear loops that run out of the mask's corners.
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
const BODY = 'M5.5 7.75C9.25 6.25 14.75 6.25 18.5 7.75V15.25C15.75 18.25 8.25 18.25 5.5 15.25Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'face-mask'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 9, 7, 14, 17.5)]],
    ...rod('M5.75 8.5C1.25 7.5 1 16.75 5.75 15', C.c3, 1.1, 'wm-k'),
    ...rod('M18.25 8.5C22.75 7.5 23 16.75 18.25 15', C.c3, 1.1, 'wm-k'),
    ['path', { d: BODY, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(BODY, 'wm-shine'),
    inkLine('M6 10.25C9.5 9.1 14.5 9.1 18 10.25', 1),
    inkLine('M6 12.6C9.5 11.45 14.5 11.45 18 12.6', 1),
    inkLine('M6.5 14.95C9.75 13.8 14.25 13.8 17.5 14.95', 1),
    ['path', { d: 'M9.25 7.6C11 7.2 13 7.2 14.75 7.6', stroke: C.shine, 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}

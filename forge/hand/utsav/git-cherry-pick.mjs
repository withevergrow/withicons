// utsav git-cherry-pick: a teal commit line with two marigold commits and a new pink one, and a pair of rani-pink cherries on two stems with a leaf, a gold arrow carrying the picked cherry onto the line.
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
const NODE = (y) => discD(5.5, y, 2)
const LEAF = 'M17.75 6.25Q18.75 3.25 22 3.5Q21.25 6.5 17.75 6.25Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'git-cherry-pick'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 3.5, 3, 7.5, 21)]],
    ...rod('M5.5 2.5V21.5', C.c4, 1.4, 'wm-k'),
    ['path', { d: NODE(5) + NODE(19), fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ['circle', { cx: 5.5, cy: 12, r: 2, fill: C.c3, ...INK, class: 'wm-a' }],
    ['circle', { cx: 5.5, cy: 12, r: 0.65, fill: C.shine, class: 'wm-a' }],
    ...rod('M14.25 10.25Q11.5 12 8.75 12', C.accent, 0.9, 'wm-a'),
    ...rod('M10.4 10.5L8.6 12L10.4 13.5', C.accent, 0.9, 'wm-a'),
    ...rod('M17.75 6.25Q15.5 8.5 14.75 14.5M17.75 6.25Q19.25 9 19.75 13', C.c4, 0.5, 'wm-s'),
    ['path', { d: LEAF, fill: C.c4, ...INK, class: 'wm-s' }],
    ['path', { d: 'M18.25 5.9Q19.75 4.5 21.25 4', stroke: C.edge, 'stroke-width': 0.35, 'stroke-linecap': 'round', class: 'wm-s' }],
    ['path', { d: discD(14.75, 16.75, 2.6) + discD(19.75, 15.25, 2.4), fill: C.c3, ...INK, class: 'wm-s' }],
    ['path', { d: 'M13.4 15.9Q13.75 15 14.6 14.9M18.5 14.5Q18.85 13.6 19.6 13.5', stroke: C.shine, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-s' }],
  ]
}

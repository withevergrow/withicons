// utsav newspaper: a folded marigold broadsheet with a rani-pink back page curling out on the left, a bold plum headline bar, a teal photo block and columns of text rules.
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
const SHEET = 'M4.5 20H19A2 2 0 0 0 21 18V5.5A1.5 1.5 0 0 0 19.5 4H8.5A1.5 1.5 0 0 0 7 5.5V17.5A2.5 2.5 0 0 1 4.5 20Z'
const BACK = 'M7 9H4.5A1.5 1.5 0 0 0 3 10.5V17.5A2.5 2.5 0 0 0 4.5 20Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'newspaper'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 10, 4, 16, 20)]],
    ['path', { d: BACK, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: SHEET, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(SHEET, 'wm-shine'),
    ['path', { d: 'M10 6.5H18A0.75 0.75 0 0 1 18.75 7.25V8A0.75 0.75 0 0 1 18 8.75H10A0.75 0.75 0 0 1 9.25 8V7.25A0.75 0.75 0 0 1 10 6.5Z', fill: C.ink, class: 'wm-a' }],
    ['path', { d: 'M9.75 10.75H13.25V14.5H9.75Z', fill: C.c4, ...INK, class: 'wm-a' }],
    ['path', { d: discD(12.2, 11.9, 0.55), fill: C.shine, class: 'wm-a' }],
    inkLine('M15 11.25H18.25M15 13.75H18.25M9.75 16.75H18.25', 0.9, 'wm-a'),
  ]
}

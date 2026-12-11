// utsav skateboard: a side-view skateboard, a thick marigold deck with upturned kicktails, teal trucks under it and two round rani-pink wheels with gold hubs.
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
const DECK = 'M1.75 9.25Q2.5 8.75 3 9.5Q3.75 11 5.5 11H18.5Q20.25 11 21 9.5Q21.5 8.75 22.25 9.25Q22 13.5 18.75 13.5H5.25Q2 13.5 1.75 9.25Z'
const TRUCKS = 'M5.25 13.5H9.25L8.25 15H6.25ZM14.75 13.5H18.75L17.75 15H15.75Z'
const wheel = (cx, cy) => [
  ['circle', { cx, cy, r: 2.25, fill: C.c3, ...INK, class: 'wm-a' }],
  ['circle', { cx, cy, r: 0.8, fill: C.accent, ...INK, 'stroke-width': 0.45, class: 'wm-a' }],
]

export default function render(icon) {
  const n = (icon && icon.name) || 'skateboard'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 12, 9, 12, 13.5)]],
    ['path', { d: TRUCKS, fill: C.c4, ...INK, class: 'wm-k' }],
    ...wheel(7.25, 16.5),
    ...wheel(16.75, 16.5),
    ['path', { d: DECK, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ['path', { d: 'M3.6 11.1Q4.4 12.25 5.75 12.25H18.25Q19.6 12.25 20.4 11.1', stroke: C.edge, 'stroke-width': U.GOLD_W, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: 'M7.5 12.25h.01M10.5 12.25h.01M13.5 12.25h.01M16.5 12.25h.01', stroke: C.shine, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: 'M4 20.75H6.5M9 20.75H15M17.5 20.75H20', stroke: C.accent, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-deco' }],
  ]
}

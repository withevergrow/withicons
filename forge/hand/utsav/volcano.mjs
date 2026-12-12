// utsav volcano: a peacock-teal cone with a glowing crater, saffron lava running down from the rim in drips, cream smoke puffs rising and a few gold sparks.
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
const CONE = 'M2.25 20.5L8.4 9.6Q8.75 9 9.5 9H14.5Q15.25 9 15.6 9.6L21.75 20.5Z'
const LAVA = 'M8.75 9.25H15.25L16.5 11.6Q16.9 13.25 15.75 13.4Q14.75 13.5 14.5 12.25Q14.3 11.4 13.6 11.75V15.25Q13.6 16.5 12.5 16.5Q11.4 16.5 11.4 15.25V12Q10.75 11.5 10.3 12.75Q9.9 14 8.85 13.75Q7.75 13.4 7.85 12.25L8 11Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'volcano'
  const gl = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(gl, 12, 9, 12, 16.5, C.c1, C.c2)]],
    ['path', { d: CONE, fill: C.c4, ...INK, class: 'wm-k' }],
    ...trim(CONE, 'wm-shine'),
    ['path', { d: LAVA, fill: `url(#${gl})`, ...INK, class: 'wm-k' }],
    ['ellipse', { cx: 12, cy: 9.25, rx: 3.25, ry: 0.85, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: discD(10.5, 6.25, 1.35) + discD(12.75, 5, 1.65) + discD(14.75, 3, 1.25), fill: C.shine, ...INK, 'stroke-width': 0.5, class: 'wm-a' }],
    ['path', { d: discD(7.25, 5.75, 0.55) + discD(17.75, 6.25, 0.55) + discD(9, 3, 0.45) + discD(19, 3.5, 0.45), fill: C.accent, ...INK, 'stroke-width': 0.35, class: 'wm-deco' }],
  ]
}

// utsav whistle: a referee whistle in side view, a round marigold chamber flush with a long flat mouthpiece, a dark air slot on top, a rani-pink lanyard ring linked through the back and three gold blast marks.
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
const BODY = 'M9.5 8.5H19.5A1.5 1.5 0 0 1 21 10V11.25A1.5 1.5 0 0 1 19.5 12.75H15.4A5.75 5.75 0 1 1 9.5 8.5Z'
const SLOT = 'M12.25 8.5H14.75V10.25H12.25Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'whistle'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 7, 8.5, 12, 20)]],
    ['circle', { cx: 5.25, cy: 7.75, r: 2.4, stroke: C.ink, 'stroke-width': 1.95, class: 'wm-a' }],
    ['circle', { cx: 5.25, cy: 7.75, r: 2.4, stroke: C.c3, 'stroke-width': 0.85, class: 'wm-a' }],
    ['path', { d: BODY, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(BODY, 'wm-shine'),
    ['path', { d: SLOT, fill: C.ink, ...INK, class: 'wm-k' }],
    ['path', { d: 'M18.25 8.5V12.75', stroke: C.ink, 'stroke-width': U.INK, class: 'wm-k' }],
    ['path', { d: 'M18.25 8.5H19.5A1.5 1.5 0 0 1 21 10V11.25A1.5 1.5 0 0 1 19.5 12.75H18.25Z', fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: 'M17 6.5L16.5 4.25M19 6.75L20 4.75M20.75 7.75L22.5 7', stroke: C.accent, 'stroke-width': 0.75, 'stroke-linecap': 'round', class: 'wm-deco' }],
  ]
}

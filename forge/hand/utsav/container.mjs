// utsav container: a shipping container in three-quarter view, a marigold long side with five bold corrugation ribs between plum corner posts, a pale gold roof and a teal door end with two lock bars.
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
const SIDE = 'M1.75 9H16.75V19.75H1.75Z'
const ROOF = 'M1.75 9L5.75 5H22.25L16.75 9Z'
const END = 'M16.75 9L22.25 5V15.75L16.75 19.75Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'container'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 6, 9, 11, 20)]],
    ['path', { d: ROOF, fill: C.edge, ...INK, class: 'wm-k' }],
    ['path', { d: END, fill: C.c4, ...INK, class: 'wm-k' }],
    inkLine('M18.75 8.75V17.5M20.5 7.5V16.25', 0.9),
    ['path', { d: SIDE, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ['path', { d: 'M1.75 9H3.5V19.75H1.75ZM15 9H16.75V19.75H15Z', fill: C.c3, ...INK, class: 'wm-k' }],
    inkLine('M3.5 10.5H15M3.5 18.25H15', 0.7),
    inkLine('M5.4 12V16.75M7.35 12V16.75M9.25 12V16.75M11.15 12V16.75M13.1 12V16.75', 1.05, 'wm-a'),
  ]
}

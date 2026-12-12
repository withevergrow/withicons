// utsav clapperboard: a marigold slate with a gold double line and two script lines, a striped band on top and the hinged clapper stick raised open with bold plum-and-cream stripes.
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
const BOARD = 'M3 13.5H21V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19Z'
const BAND = 'M3 10.5H21V13.5H3Z'
// the clapper stick: a 2.9u band hinged at (3, 10.25), opened 15 degrees
const A = -15 * Math.PI / 180, ux = Math.cos(A), uy = Math.sin(A), nx = uy, ny = -ux
const S = (s, t) => num(3 + s * ux + t * nx) + ' ' + num(10.1 + s * uy + t * ny)
const STICK = `M${S(0, 0)}L${S(18.1, 0)}L${S(18.1, 2.9)}L${S(0, 2.9)}Z`
let stripes = ''
for (const s of [2.2, 7.4, 12.6]) stripes += `M${S(s, 0)}L${S(s + 2.6, 0)}L${S(s + 3.9, 2.9)}L${S(s + 1.3, 2.9)}Z`
let bandStripes = ''
for (const x of [4.5, 9.7, 14.9]) bandStripes += `M${num(x + 1.3)} 10.5H${num(x + 3.9)}L${num(x + 2.6)} 13.5H${num(x)}Z`

export default function render(icon) {
  const n = (icon && icon.name) || 'clapperboard'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 9, 13.5, 14, 21)]],
    ['path', { d: BOARD, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(BOARD, 'wm-shine'),
    inkLine('M6 16.25H14.5M6 18.5H11.5', 0.95),
    ['path', { d: discD(17.5, 17.4, 1.1), fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: BAND, fill: C.shine, class: 'wm-k' }],
    ['path', { d: bandStripes, fill: C.ink, class: 'wm-k' }],
    ['path', { d: BAND, fill: 'none', ...INK, class: 'wm-k' }],
    ['path', { d: STICK, fill: C.shine, class: 'wm-a' }],
    ['path', { d: stripes, fill: C.ink, class: 'wm-a' }],
    ['path', { d: STICK, fill: 'none', ...INK, class: 'wm-a' }],
    ['path', { d: discD(3.6, 10.3, 0.75), fill: C.c3, ...INK, class: 'wm-a' }],
  ]
}

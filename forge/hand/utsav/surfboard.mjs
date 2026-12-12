// utsav surfboard: a diagonal surfboard with a pointed nose at the top right and a squared tail, a rani-pink centre stripe, a teal fin by the tail and a coiled teal leash.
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
// drawn along an axis (u forward, v across), then turned to the diagonal and baked
const A = -45 * Math.PI / 180, CX = 12, CY = 12
const P = (u, v) => `${num(CX + u * Math.cos(A) - v * Math.sin(A))} ${num(CY + u * Math.sin(A) + v * Math.cos(A))}`
const BOARD = `M${P(-10, -2.8)}C${P(-4, -4.4)} ${P(4, -4.2)} ${P(11.25, 0)}C${P(4, 4.2)} ${P(-4, 4.4)} ${P(-10, 2.8)}Q${P(-10.9, 2.6)} ${P(-10.9, 1.75)}L${P(-10.9, -1.75)}Q${P(-10.9, -2.6)} ${P(-10, -2.8)}Z`
const STRIPE = `M${P(-9.25, 0)}L${P(8.75, 0)}`
const FIN = `M${P(-9.25, 3)}L${P(-8, 5.6)}Q${P(-7.6, 6.1)} ${P(-7.25, 5.5)}L${P(-6.25, 3.5)}Z`
const LEASH = `M${P(-10.9, 0)}C${P(-12.4, 0.2)} ${P(-12.4, -2.6)} ${P(-11.4, -3.6)}`

export default function render(icon) {
  const n = (icon && icon.name) || 'surfboard'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 6, 7, 17, 18)]],
    ['path', { d: FIN, fill: C.c4, ...INK, class: 'wm-k' }],
    ['path', { d: LEASH, stroke: C.c4, 'stroke-width': 0.75, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: BOARD, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(BOARD, 'wm-shine'),
    ['path', { d: STRIPE, stroke: C.ink, 'stroke-width': 1.9, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: STRIPE, stroke: C.c3, 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-a' }],
  ]
}

// utsav pinata: a festive donkey pinata hanging on a rope, a big marigold body and head with long rani-pink ears, zigzag pink and teal fringe stripes, short striped legs and a fringed tail.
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
const BODY = 'M4.25 9H16V6.25Q16 4.25 18 4.25H19.75Q21.5 4.25 21.5 6V6.75Q21.5 8.5 19.75 8.5H18.5V15.25Q18.5 16.5 17.25 16.5H4.25Q3 16.5 3 15.25V10.25Q3 9 4.25 9Z'
const LEGS = 'M4.5 16H7V20.25Q7 20.75 6.5 20.75H5Q4.5 20.75 4.5 20.25ZM14.5 16H17V20.25Q17 20.75 16.5 20.75H15Q14.5 20.75 14.5 20.25Z'
const EARS = 'M16.25 4.75L15.5 1.5Q15.6 .9 16.15 1.15L18.25 4.25ZM18.5 4.25L19.25 1.15Q19.75 .85 20.05 1.35L20.25 4.5Z'
// zigzag paper fringe bands across the body (inside the outline)
function zig(y0, y1, x0, x1) {
  let d = `M${x0} ${y0}`
  for (let x = x0 + 0.5, k = 1; x <= x1 + 0.01; x += 0.5, k++) d += `L${num(x)} ${k % 2 ? r2(y0 - 0.45) : y0}`
  d += `L${x1} ${y1}`
  for (let x = x1 - 0.5, k = 1; x >= x0 - 0.01; x -= 0.5, k++) d += `L${num(x)} ${k % 2 ? r2(y1 + 0.45) : y1}`
  return d + 'Z'
}
export default function render(icon) {
  const n = (icon && icon.name) || 'pinata'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 8, 4, 14, 17)]],
    ...rod('M9 1.25V9', C.accent, 0.5, 'wm-k'),
    ['path', { d: 'M2.6 10.25Q1.25 10.5 1.25 12.75M2.75 10.6Q2 11.5 2.25 13.25', stroke: C.c3, 'stroke-width': 0.75, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: EARS, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: LEGS, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ['path', { d: 'M4.75 18.25H6.75M14.75 18.25H16.75', stroke: C.c3, 'stroke-width': 1, class: 'wm-k' }],
    ['path', { d: BODY, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ['path', { d: zig(11, 12, 3.75, 17.75), fill: C.c3, class: 'wm-a' }],
    ['path', { d: zig(13.75, 14.75, 3.75, 17.75), fill: C.c4, class: 'wm-a' }],
    ['circle', { cx: 18.75, cy: 6, r: 0.55, fill: C.ink, class: 'wm-k' }],
    ['circle', { cx: 9, cy: 9, r: 0.55, fill: C.accent, ...INK, 'stroke-width': 0.4, class: 'wm-k' }],
  ]
}

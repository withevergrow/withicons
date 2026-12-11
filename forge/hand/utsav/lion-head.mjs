// utsav lion-head: a front-facing lion, a round marigold face with small ears inside a scalloped saffron-to-pink mane ring, plum eyes, a cream two-lobed muzzle with a plum nose and a tiny gold bindu.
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
const P = (d, fill, cls = 'wm-k', w = U.INK) => ['path', { d, fill, ...INK, 'stroke-width': w, class: cls }]
const shineDot = (x, y, r, cls = 'wm-shine') => ['circle', { cx: x, cy: y, r, fill: C.shine, class: cls }]
// a small rangoli rosette: eight pink petals round a gold bindu
function rosette(x, y, R, cls = 'wm-shine') {
  let d = ''
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 - Math.PI / 2, ca = Math.cos(a), sa = Math.sin(a), w = R * 0.34
    const b = [x + ca * R * 0.3, y + sa * R * 0.3], t = [x + ca * R, y + sa * R], m = [x + ca * R * 0.62, y + sa * R * 0.62]
    d += `M${num(b[0])} ${num(b[1])}Q${num(m[0] - sa * w)} ${num(m[1] + ca * w)} ${num(t[0])} ${num(t[1])}Q${num(m[0] + sa * w)} ${num(m[1] - ca * w)} ${num(b[0])} ${num(b[1])}z`
  }
  return [['path', { d, fill: C.c3, stroke: C.ink, 'stroke-width': 0.28, 'stroke-linejoin': 'round', class: cls }], ['path', { d: discD(x, y, Math.max(0.42, R * 0.24)), fill: C.edge, stroke: C.ink, 'stroke-width': 0.24, class: cls }]]
}

const CX = 12, CY = 12.5
function mane(R = 8.35, k = 12, r = 2.25) {
  let d = ''
  for (let i = 0; i <= k; i++) {
    const a = (i / k) * Math.PI * 2 - Math.PI / 2, x = CX + R * Math.cos(a), y = CY + R * Math.sin(a)
    d += i ? `A${r} ${r} 0 0 1 ${num(x)} ${num(y)}` : `M${num(x)} ${num(y)}`
  }
  return d + 'Z'
}
const MUZZLE = 'M12 14.42A1.65 1.65 0 1 0 12 16.58A1.65 1.65 0 1 0 12 14.42Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'lion-head'
  const g = `wg-utsav-${n}-0`
  const M = mane()
  return [
    ['defs', {}, [grad(g, 9, 2.5, 15, 22.5, C.c2, C.c3)]],
    P(M, `url(#${g})`), ...trim(M),
    P(discD(7.4, 8, 1.55), C.c1), P(discD(7.4, 8, 0.7), C.c3, 'wm-k', 0.3),
    P(discD(16.6, 8, 1.55), C.c1), P(discD(16.6, 8, 0.7), C.c3, 'wm-k', 0.3),
    P(discD(CX, 13.25, 6), C.c1),
    ['circle', { cx: 9.6, cy: 11.9, r: 0.85, fill: C.ink, class: 'wm-a' }], shineDot(9.85, 11.65, 0.3, 'wm-a'),
    ['circle', { cx: 14.4, cy: 11.9, r: 0.85, fill: C.ink, class: 'wm-a' }], shineDot(14.65, 11.65, 0.3, 'wm-a'),
    P(MUZZLE, C.shine),
    ['path', { d: 'M12 15.25V16', stroke: C.ink, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-k' }],
    P('M10.9 13.85H13.1L12 15.25Z', C.ink, 'wm-k', 0.35),
    ['path', { d: discD(10.35, 15.75, 0.18) + discD(10.9, 16.3, 0.18) + discD(13.65, 15.75, 0.18) + discD(13.1, 16.3, 0.18), fill: C.ink, class: 'wm-k' }],
    P(discD(12, 9.6, 0.45), C.c3, 'wm-deco', 0.3),
  ]
}

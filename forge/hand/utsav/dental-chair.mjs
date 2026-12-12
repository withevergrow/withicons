// utsav dental-chair: a reclined chair seen from the side, a pink headrest and a marigold back-seat-leg cushion on a gold column and pink base, with an overhead lamp on a swinging arm from a ceiling mount.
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

const CUSH = 'M3.5 9.25L8.75 13.5H15.25L20 16.5'
const BASE = 'M6 19.5H16A1.25 1.25 0 0 1 17.25 20.75V21.5H4.75V20.75A1.25 1.25 0 0 1 6 19.5Z'
const LAMP = 'M6 5.5A2.75 1.75 0 0 1 11.5 5.5L11.75 6.75H5.75Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'dental-chair'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 8, 9, 13, 17)]],
    P('M10 14.75H12.5V19.75H10Z', C.accent),
    P(BASE, C.c3),
    ['path', { d: CUSH, stroke: C.ink, 'stroke-width': 3.84, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: CUSH, stroke: `url(#${g})`, 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-k' }],
    ['path', { d: 'M5 10.5L8.5 13.3H15.2', fill: 'none', stroke: C.edge, 'stroke-width': U.GOLD_W, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-shine' }],
    ...rod('M2.4 7.6L3.6 8.5', C.c3, 1.7, 'wm-k'),
    ...rod('M12.5 12.25H15.25', C.c3, 0.7, 'wm-k'),
    ...rod('M13 1.75H18', C.c3, 0.8, 'wm-k'),
    ...rod('M15.5 2.25L10 4.25', C.accent, 0.7, 'wm-a'),
    P(LAMP, C.c4, 'wm-a'),
    ['path', { d: 'M6.25 6.75H11.25L10.5 7.75H7Z', fill: C.shine, stroke: C.ink, 'stroke-width': 0.35, 'stroke-linejoin': 'round', class: 'wm-a' }],
  ]
}

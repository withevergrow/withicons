// utsav cctv: a box security camera on a wall bracket, a marigold body under a teal sun-visor with a pink front face holding a big teal-and-plum lens, an L-shaped gold arm to a pink wall plate.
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

const BODY = 'M3.75 7.25H15V13.75H5.25A1.5 1.5 0 0 1 3.75 12.25Z'
const FACE = 'M15 6.25H19.75A1.5 1.5 0 0 1 21.25 7.75V13.25A1.5 1.5 0 0 1 19.75 14.75H15Z'
const VISOR = 'M3 5H20.5A1.5 1.5 0 0 1 22 6.5V6.75H3.75A.75 .75 0 0 1 3 6Z'
const PLATE = 'M2 15.5A.75 .75 0 0 1 2.75 14.75H4.25A.75 .75 0 0 1 5 15.5V21A.75 .75 0 0 1 4.25 21.75H2.75A.75 .75 0 0 1 2 21Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'cctv'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 8, 7, 10, 14)]],
    ...rod('M9.5 13.75V18.25H5', C.accent, 1.1, 'wm-k'),
    P(PLATE, C.c3),
    P(BODY, `url(#${g})`), ...trim(BODY),
    P(FACE, C.c3),
    P(VISOR, C.c4),
    P(discD(18.1, 10.5, 2.3), C.c4),
    P(discD(18.1, 10.5, 1.2), C.ink, 'wm-k', 0.3),
    shineDot(17.65, 10.05, 0.42),
    P(discD(6.25, 10.5, 0.6), C.c3, 'wm-deco', 0.4),
  ]
}

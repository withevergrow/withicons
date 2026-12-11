// utsav pandal: a festival canopy, a marigold gable roof with a gold finial and a rani-pink scalloped valance, on two gold poles over a teal platform, a small marigold garland hanging at the centre.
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

const ROOF = 'M2 9.25L11.25 3.4A1.4 1.4 0 0 1 12.75 3.4L22 9.25Z'
function valance(x0 = 2, x1 = 22, y = 9.25, k = 5, dep = 2.1) {
  const w = (x1 - x0) / k
  let d = `M${num(x0)} ${num(y)}`
  for (let i = 0; i < k; i++) d += `Q${num(x0 + w * (i + 0.5))} ${num(y + dep * 2)} ${num(x0 + w * (i + 1))} ${num(y)}`
  return d + 'Z'
}
const STAGE = 'M2.5 19.75H21.5A.75 .75 0 0 1 22.25 20.5V21A.75 .75 0 0 1 21.5 21.75H2.5A.75 .75 0 0 1 1.75 21V20.5A.75 .75 0 0 1 2.5 19.75Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'pandal'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 10, 3, 14, 9.25)]],
    ...rod('M4.25 10.5V19.75M19.75 10.5V19.75', C.accent, 1.1, 'wm-k'),
    P(STAGE, C.c4),
    ...rod('M12 11.25V13', C.c3, 0.35, 'wm-a'),
    P(discD(12, 14.1, 1.1), C.c2, 'wm-a', 0.5),
    P(discD(12, 14.1, 0.45), C.accent, 'wm-a', 0.3),
    P(valance(), C.c3, 'wm-a'),
    P(ROOF, `url(#${g})`), ...trim(ROOF),
    P(discD(12, 2.1, 0.8), C.accent, 'wm-deco', 0.45),
  ]
}

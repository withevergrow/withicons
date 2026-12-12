// utsav ring-box: an open hinged box, a marigold lid lined in rani-pink velvet standing behind a gold ring whose cream diamond sits on top, the ring set into the box's marigold base with a rosette on its front.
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

const LID = 'M4.5 13L3.75 4.75A1.75 1.75 0 0 1 5.5 3H18.5A1.75 1.75 0 0 1 20.25 4.75L19.5 13Z'
const VELVET = 'M6.1 12.5L5.6 5.4A.85 .85 0 0 1 6.45 4.5H17.55A.85 .85 0 0 1 18.4 5.4L17.9 12.5Z'
const BASE = 'M3 13.5H21V19.25A1.75 1.75 0 0 1 19.25 21H4.75A1.75 1.75 0 0 1 3 19.25Z'
const GEM = 'M10.5 5.25H13.5L14.75 6.75L12 9.5L9.25 6.75Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'ring-box'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 9, 3, 15, 21)]],
    P(LID, `url(#${g})`),
    P(VELVET, C.c3),
    ...rod('M9.4 13.4A2.6 2.6 0 1 1 14.6 13.4', C.accent, 0.95, 'wm-a'),
    P(GEM, C.shine, 'wm-s'),
    ['path', { d: 'M9.25 6.75H14.75M10.5 5.25L12 9.5L13.5 5.25', fill: 'none', stroke: C.c4, 'stroke-width': 0.35, 'stroke-linejoin': 'round', class: 'wm-s' }],
    P(BASE, `url(#${g})`), ...trim(BASE),
    ...rosette(12, 17.25, 1.65),
    ['path', { d: 'M17 6.2L17.3 6.95L18.05 7.25L17.3 7.55L17 8.3L16.7 7.55L15.95 7.25L16.7 6.95Z', fill: C.shine, class: 'wm-deco' }],
  ]
}

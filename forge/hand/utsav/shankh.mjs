// utsav shankh: a conch lying on its side, a cream-to-marigold shell with a stepped spire of ridged coil bands on the right tapering to the canal tip on the left, and its rani-pink opening filling the underside.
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

const BODY = 'M1.75 12.75C4 12.25 5.75 9.5 8.75 7.75Q9.6 6.4 10.6 6.95Q11.6 5.7 12.75 6.45Q13.9 5.5 14.9 6.5Q15.9 6.3 16.75 7.25L21.75 9.75C22.4 10.1 22.4 11 21.75 11.35L17.75 13.25C17.5 16.75 14.75 19.5 10.75 19.5C7 19.5 4.25 16.5 1.75 12.75Z'
const MOUTH = 'M3.6 14.9C7 14.6 11.5 13.75 17.75 13.25C17.5 16.75 14.75 19.5 10.75 19.5C7.75 19.5 5.4 17.6 3.6 14.9Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'shankh'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 10, 6.5, 12, 19.5, C.shine, C.c1)]],
    P(BODY, `url(#${g})`), ...trim(BODY),
    ['path', { d: 'M16.75 7.25C15.9 9 15.9 11.5 17.75 13.25M18.6 8.15C18 9.4 18.1 11.1 19.2 12.55M20.35 9.05C20 9.85 20.05 10.85 20.6 11.85', fill: 'none', stroke: C.ink, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M8.6 8.6C10.75 9.4 13.5 9.6 16.25 8.75', fill: 'none', stroke: C.c3, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    P(MOUTH, C.c3, 'wm-a'),
    ['path', { d: 'M7 16.4C9.5 17.5 12.75 17.25 15.25 15.6', fill: 'none', stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: 'M6.5 15.35C9.5 15.1 12.5 14.6 15.75 14.25', fill: 'none', stroke: C.shine, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}

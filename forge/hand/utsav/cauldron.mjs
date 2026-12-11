// utsav cauldron: a round marigold pot on two stubby legs under a rani-pink rim, brimming with bubbling teal potion that drips over the edge, two teal bubbles rising above.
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

const BODY = 'M5 11H19C20.5 12.25 21 13.75 21 15.25C21 18.5 17.5 20.5 12 20.5C6.5 20.5 3 18.5 3 15.25C3 13.75 3.5 12.25 5 11Z'
const RIM = 'M4.5 8.75H19.5A1.25 1.25 0 0 1 20.75 10V10.25A1.25 1.25 0 0 1 19.5 11.5H4.5A1.25 1.25 0 0 1 3.25 10.25V10A1.25 1.25 0 0 1 4.5 8.75Z'
const BREW = 'M5.5 9C5.75 7.5 7.25 7 8.5 7.6C9.25 6.25 11.25 6 12.25 7.1C13.25 6.1 15.25 6.4 15.75 7.6C17 7.1 18.5 7.75 18.5 9Z'
const DRIP = 'M7.25 10.5V12.5A.85 .85 0 0 0 8.95 12.5V10.5Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'cauldron'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 9, 11, 15, 20.5)]],
    P('M6.25 18.5H8.25V21A.75 .75 0 0 1 7.5 21.75H7A.75 .75 0 0 1 6.25 21Z', C.c3),
    P('M15.75 18.5H17.75V21A.75 .75 0 0 1 17 21.75H16.5A.75 .75 0 0 1 15.75 21Z', C.c3),
    P(BODY, `url(#${g})`), ...trim(BODY),
    P(BREW, C.c4),
    P(RIM, C.c3),
    P(DRIP, C.c4),
    ...rosette(12, 15.75, 1.75),
    P(discD(9.75, 4.25, 1.3), C.c4, 'wm-s'),
    shineDot(9.35, 3.85, 0.38, 'wm-s'),
    P(discD(13.75, 2.25, 0.85), C.c4, 'wm-s'),
    shineDot(13.5, 2, 0.26, 'wm-s'),
  ]
}

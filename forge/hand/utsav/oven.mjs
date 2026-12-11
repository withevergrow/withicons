// utsav oven: a marigold range oven, a pink control strip with three cream knobs and a teal display, a door with a cream handle and a dark plum window glowing with a single gold flame, on two pink feet.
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

import { flameD } from '../../styles/_utsav-core.mjs'
const BODY = 'M5.5 2.5H18.5A2 2 0 0 1 20.5 4.5V18.5A2 2 0 0 1 18.5 20.5H5.5A2 2 0 0 1 3.5 18.5V4.5A2 2 0 0 1 5.5 2.5Z'
const STRIP = 'M5.25 3.75H18.75A.75 .75 0 0 1 19.5 4.5V6.5A.75 .75 0 0 1 18.75 7.25H5.25A.75 .75 0 0 1 4.5 6.5V4.5A.75 .75 0 0 1 5.25 3.75Z'
const WIN = 'M7.75 11.25H16.25A1 1 0 0 1 17.25 12.25V17A1 1 0 0 1 16.25 18H7.75A1 1 0 0 1 6.75 17V12.25A1 1 0 0 1 7.75 11.25Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'oven'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 9, 2.5, 15, 20.5)]],
    P('M5.5 20.25H7.75V21.25A.5 .5 0 0 1 7.25 21.75H6A.5 .5 0 0 1 5.5 21.25Z', C.c3),
    P('M16.25 20.25H18.5V21.25A.5 .5 0 0 1 18 21.75H16.75A.5 .5 0 0 1 16.25 21.25Z', C.c3),
    P(BODY, `url(#${g})`), ...trim(BODY),
    P(STRIP, C.c3),
    P(discD(7, 5.5, 0.85), C.shine, 'wm-k', 0.4), P(discD(9.6, 5.5, 0.85), C.shine, 'wm-k', 0.4), P(discD(12.2, 5.5, 0.85), C.shine, 'wm-k', 0.4),
    ['path', { d: 'M7 5.5V4.85M9.6 5.5V4.85M12.2 5.5V4.85', stroke: C.ink, 'stroke-width': 0.35, 'stroke-linecap': 'round', class: 'wm-k' }],
    P('M14.5 4.75H17.75V6.25H14.5Z', C.c4, 'wm-k', 0.4),
    ...rod('M8.5 9.25H15.5', C.shine, 0.6, 'wm-k'),
    P(WIN, C.ink, 'wm-k', 0.5),
    P(flameD(12, 15.6, 2), C.accent, 'wm-a', 0.4),
    P(flameD(12, 16.2, 0.9), C.shine, 'wm-a', 0.25),
  ]
}

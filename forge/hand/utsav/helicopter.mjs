// utsav helicopter: side-on, a round marigold bubble cabin with a teal window, a pink tail boom to a small tail fin and rotor, pink landing skids and a long gold main rotor on a short mast.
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

const CABIN = 'M3.5 12.75C3.5 9.5 6.25 7.5 9.5 7.5H12C14.5 7.5 15.75 9 15.75 11.25V14.5A2 2 0 0 1 13.75 16.5H7.25C5.25 16.5 3.5 14.75 3.5 12.75Z'
const WIN = 'M4.6 11.75C4.9 9.75 6.6 8.6 8.75 8.6H10V11.75Z'
const BOOM = 'M15.25 10.5L20.25 9.6V11.4L15.25 13.75Z'
const FIN = 'M19.25 9.9L20.25 6.75H21.5L21.25 11.25H19.25Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'helicopter'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 8, 7.5, 11, 16.5)]],
    ...rod('M8 16.5V19.25M13 16.5V19.25', C.c3, 0.6, 'wm-k'),
    ...rod('M4.5 18.25C4.75 19 5.25 19.25 6 19.25H17', C.c3, 0.9, 'wm-k'),
    P(BOOM, C.c3),
    P(FIN, C.c3),
    ...rod('M10 4.75V7.5', C.accent, 0.8, 'wm-k'),
    P(CABIN, `url(#${g})`), ...trim(CABIN),
    P(WIN, C.c4),
    ['path', { d: 'M5.75 10.75C6 9.9 6.75 9.4 7.75 9.35', fill: 'none', stroke: C.shine, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ...rod('M2.5 4.25H17.5', C.accent, 0.9, 'wm-a'),
    P(discD(10, 4.25, 0.85), C.c3, 'wm-a', 0.4),
    P(discD(20.85, 7.6, 0.6), C.accent, 'wm-deco', 0.4),
  ]
}

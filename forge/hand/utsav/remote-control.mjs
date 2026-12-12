// utsav remote-control: a slim upright marigold remote with a pink power button, a teal d-pad ring round a cream OK key, two rows of cream buttons, and two small pink signal arcs above.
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

const BODY = 'M10.25 5.5H13.75A2.5 2.5 0 0 1 16.25 8V20A2.5 2.5 0 0 1 13.75 22.5H10.25A2.5 2.5 0 0 1 7.75 20V8A2.5 2.5 0 0 1 10.25 5.5Z'
const pill = (x, y) => `M${num(x - 0.55)} ${num(y - 0.4)}H${num(x + 0.55)}A.4 .4 0 0 1 ${num(x + 0.55)} ${num(y + 0.4)}H${num(x - 0.55)}A.4 .4 0 0 1 ${num(x - 0.55)} ${num(y - 0.4)}Z`

export default function render(icon) {
  const n = (icon && icon.name) || 'remote-control'
  const g = `wg-utsav-${n}-0`
  let keys = ''
  for (const y of [17.75, 20]) for (const x of [10, 12, 14]) keys += pill(x, y)
  return [
    ['defs', {}, [grad(g, 10, 5.5, 14, 22.5)]],
    ...rod('M10.4 3.6A2.4 2.4 0 0 1 13.6 3.6', C.c3, 0.55, 'wm-s'),
    ...rod('M8.75 1.75A4.75 4.75 0 0 1 15.25 1.75', C.c3, 0.55, 'wm-s'),
    P(BODY, `url(#${g})`), ...trim(BODY),
    P(discD(12, 8.25, 0.95), C.c3),
    ['path', { d: 'M12 7.75V8.4', stroke: C.shine, 'stroke-width': 0.35, 'stroke-linecap': 'round', class: 'wm-k' }],
    P(discD(12, 13, 2.35), C.c4, 'wm-a'),
    ['path', { d: 'M12 11.05L11.6 11.55H12.4ZM12 14.95L11.6 14.45H12.4ZM10.05 13L10.55 12.6V13.4ZM13.95 13L13.45 12.6V13.4Z', fill: C.shine, class: 'wm-a' }],
    P(discD(12, 13, 0.9), C.shine, 'wm-a', 0.4),
    ['path', { d: keys, fill: C.shine, stroke: C.ink, 'stroke-width': 0.3, class: 'wm-k' }],
  ]
}

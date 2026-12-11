// utsav toran: a doorway garland, a marigold band dotted in cream across the top with five teal mango leaves hanging below it in a V, each from a saffron marigold bloom, gold midribs down each leaf.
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

const BAND = 'M3 3H21A1.25 1.25 0 0 1 22.25 4.25V4.75A1.25 1.25 0 0 1 21 6H3A1.25 1.25 0 0 1 1.75 4.75V4.25A1.25 1.25 0 0 1 3 3Z'
const leaf = (x, top, b) => `M${num(x)} ${num(top)}C${num(x + 2.1)} ${num(top + 2)} ${num(x + 2.1)} ${num(b - 3)} ${num(x)} ${num(b)}C${num(x - 2.1)} ${num(b - 3)} ${num(x - 2.1)} ${num(top + 2)} ${num(x)} ${num(top)}Z`
const LEAVES = [[4, 14.25], [8, 17.25], [12, 20.75], [16, 17.25], [20, 14.25]]

export default function render(icon) {
  const n = (icon && icon.name) || 'toran'
  const g = `wg-utsav-${n}-0`
  let ribs = '', dots = '', blooms = ''
  for (const [x, b] of LEAVES) { ribs += `M${num(x)} ${num(8.25)}V${num(b - 1.25)}`; blooms += discD(x, 6.75, 1.15) }
  for (let x = 4; x <= 20; x += 2) dots += discD(x + 1, 4.5, 0.3)
  return [
    ['defs', {}, [grad(g, 12, 3, 12, 6)]],
    P(LEAVES.map(([x, b]) => leaf(x, 6.75, b)).join(''), C.c4, 'wm-a'),
    ['path', { d: ribs, stroke: C.edge, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-a' }],
    P(BAND, `url(#${g})`),
    ['path', { d: dots, fill: C.shine, class: 'wm-shine' }],
    P(blooms, C.c2, 'wm-a', 0.5),
    ['path', { d: LEAVES.map(([x]) => discD(x, 6.75, 0.45)).join(''), fill: C.accent, stroke: C.ink, 'stroke-width': 0.25, class: 'wm-a' }],
  ]
}

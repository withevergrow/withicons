// utsav peacock-feather: a long marigold feather slanting up to the right on a slim gold quill, fine plum fringe barbs along both edges and a teal-and-plum eye ringed in gold near the tip.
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

// the feather's axis runs from the quill end Q to the tip T
const Q = [3.25, 21.25], T = [19.75, 3.75]
const L = Math.hypot(T[0] - Q[0], T[1] - Q[1]), ux = (T[0] - Q[0]) / L, uy = (T[1] - Q[1]) / L, nx = -uy, ny = ux
const at = (t, s) => [Q[0] + ux * L * t + nx * s, Q[1] + uy * L * t + ny * s]
const T0 = 0.27 // where the vane starts
const half = t => { const u = (t - T0) / (1 - T0); return 4.5 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, u))), 0.55) * (0.5 + 0.5 * u) }
function vane() {
  const N = 28, L1 = [], R1 = []
  for (let i = 0; i <= N; i++) { const t = T0 + (1 - T0) * i / N, h = i === N ? 0 : half(t); L1.push(at(t, h)); R1.push(at(t, -h)) }
  const pts = [...L1, ...R1.reverse().slice(1)]
  return 'M' + pts.map(p => `${num(p[0])} ${num(p[1])}`).join('L') + 'Z'
}
function barbs() {
  let d = ''
  for (let i = 1; i < 12; i++) {
    const t = T0 + (1 - T0) * i / 13, h = half(t)
    for (const s of [1, -1]) {
      const a = at(t, s * (h - 0.1)), b = at(t + 0.035, s * (h + 0.9))
      d += `M${num(a[0])} ${num(a[1])}L${num(b[0])} ${num(b[1])}`
    }
  }
  return d
}
const E = at(0.73, 0)

export default function render(icon) {
  const n = (icon && icon.name) || 'peacock-feather'
  const g = `wg-utsav-${n}-0`
  const V = vane()
  const tip = at(0.97, 0), base = at(0.36, 0)
  return [
    ['defs', {}, [grad(g, 6, 18, 17, 6)]],
    ...rod(`M${num(Q[0])} ${num(Q[1])}L${num(base[0])} ${num(base[1])}`, C.accent, 0.6, 'wm-k'),
    ['path', { d: barbs(), stroke: C.ink, 'stroke-width': 0.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    P(V, `url(#${g})`),
    ['path', { d: `M${num(base[0])} ${num(base[1])}L${num(tip[0])} ${num(tip[1])}`, stroke: C.edge, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-shine' }],
    P(discD(E[0], E[1], 3), C.accent, 'wm-a'),
    P(discD(E[0], E[1], 2.05), C.c4, 'wm-a', 0.4),
    P(discD(E[0] - 0.1, E[1] + 0.1, 1.05), C.ink, 'wm-a', 0.3),
    shineDot(r2(E[0] - 0.4), r2(E[1] - 0.25), 0.3, 'wm-a'),
  ]
}

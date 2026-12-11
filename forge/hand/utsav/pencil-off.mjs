// utsav pencil-off: the whole pencil lying diagonally (graphite tip, cream wood cone, marigold body, gold ferrule, pink eraser) crossed out by a slim rani-pink slash with an ink border.
import { parsePath, area } from '../../kernel/geom.mjs'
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
// evenly spaced points along a closed loop
function along(loop, sp) {
  const n = loop.length, seg = []
  let L = 0
  for (let i = 0; i < n; i++) { const a = loop[i], b = loop[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); seg.push(l); L += l }
  const k = Math.round(L / sp), step = L / k, out = []
  let i = 0, acc = 0
  for (let q = 0; q < k; q++) {
    const t = (q + 0.5) * step
    while (i < n - 1 && acc + seg[i] < t) { acc += seg[i]; i++ }
    const a = loop[i], b = loop[(i + 1) % n], u = seg[i] ? (t - acc) / seg[i] : 0
    out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u])
  }
  return out
}
// the style's fine gold double line inside a shape, plus cream bindu dot-work on broad outer loops
function trim(d, cls = 'wm-shine', dots = 0) {
  const out = []
  const g = inset(d, U.GOLD_IN)
  if (g.length) out.push(['path', { d: loopsD(g), fill: 'none', stroke: C.edge, 'stroke-width': U.GOLD_W, 'stroke-linejoin': 'round', class: cls }])
  if (dots) {
    let s = ''
    for (const l of inset(d, 1.6)) {
      if (area(l) >= 0) continue
      let x0 = 99, y0 = 99, x1 = -99, y1 = -99
      for (const [x, y] of l) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y) }
      if (Math.min(x1 - x0, y1 - y0) < dots) continue
      for (const [x, y] of along(l, 1.5)) s += discD(x, y, U.BINDU)
    }
    if (s) out.push(['path', { d: s, fill: C.shine, class: cls }])
  }
  return out
}
const grad = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]
// a two-layer rod: ink under a coloured core
const rod = (d, col, w, cls) => [['path', { d, stroke: C.ink, 'stroke-width': r2(w + 2 * U.INK), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }], ['path', { d, stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]]
const eye = (x, y, r, cls = 'wm-k') => [['circle', { cx: x, cy: y, r, fill: C.ink, class: cls }], ['circle', { cx: r2(x + r * 0.32), cy: r2(y - r * 0.32), r: r2(Math.max(0.22, r * 0.36)), fill: C.shine, class: cls }]]

// the whole pencil lying diagonally (graphite tip lower left, cream wood cone, marigold body, gold ferrule, pink
// eraser upper right) crossed out by a slim rani-pink slash with an ink border, perpendicular to the pencil
const A = -Math.PI / 4, CX = 11.45, CY = 12.55
const P = (u, v) => [CX + u * Math.cos(A) - v * Math.sin(A), CY + u * Math.sin(A) + v * Math.cos(A)]
const pt = (u, v) => P(u, v).map(num).join(' ')
const W = 2.85
const quad = (u0, u1, v0 = -W, v1 = W) => `M${pt(u0, v0)}L${pt(u1, v0)}L${pt(u1, v1)}L${pt(u0, v1)}Z`
const BODY = quad(-5.5, 5.25)
const CONE = `M${pt(-5.5, -W)}L${pt(-10, -0.4)}Q${pt(-10.35, 0)} ${pt(-10, 0.4)}L${pt(-5.5, W)}Z`
const LEAD = `M${pt(-8.4, -1.05)}L${pt(-10, -0.4)}Q${pt(-10.35, 0)} ${pt(-10, 0.4)}L${pt(-8.4, 1.05)}Z`
const FERRULE = quad(5, 7, -W - 0.15, W + 0.15)
const ERASER = `M${pt(6.75, -W)}L${pt(8.5, -W)}A${W} ${W} 0 0 1 ${pt(8.5, W)}L${pt(6.75, W)}Z`

export default function render(icon) {
  const n = (icon && icon.name) || 'pencil-off'
  const g = `wg-utsav-${n}-0`
  const slash = 'M4.5 4.5L19.5 19.5'
  return [
    ['defs', {}, [grad(g, 9, 5, 15, 19)]],
    ['path', { d: ERASER, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: BODY, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(BODY, 'wm-shine'),
    ['path', { d: `M${pt(-4, 0)}L${pt(-1.75, 0)}M${pt(1.75, 0)}L${pt(3.75, 0)}`, stroke: C.edge, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: CONE, fill: C.shine, ...INK, class: 'wm-k' }],
    ['path', { d: LEAD, fill: C.ink, class: 'wm-k' }],
    ['path', { d: FERRULE, fill: C.accent, ...INK, class: 'wm-k' }],
    ['path', { d: `M${pt(6, -W)}L${pt(6, W)}`, stroke: C.ink, 'stroke-width': 0.4, class: 'wm-k' }],
    ['path', { d: slash, stroke: C.ink, 'stroke-width': 2.2, 'stroke-linecap': 'round', class: 'wm-s' }],
    ['path', { d: slash, stroke: C.c3, 'stroke-width': 1, 'stroke-linecap': 'round', class: 'wm-s' }],
  ]
}

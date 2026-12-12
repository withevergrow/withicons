// utsav watermelon: a half-round slice, flat edge up: a teal-green rind, a cream band, rani-pink flesh with a soft highlight and five small ink teardrop seeds pointing to the centre.
import { parsePath, area } from '../../kernel/geom.mjs'
import * as F from '../../styles/_utsav-sfield.mjs'
import { C, U, loopsD, discD, num } from '../../styles/_utsav-core.mjs'

const INK = { stroke: C.ink, 'stroke-width': U.INK, 'stroke-linejoin': 'round' }
const r2 = v => Math.round(v * 100) / 100
const pt = (x, y) => num(x) + ' ' + num(y)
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
// field helpers: a filled region, a round stroke of width w, and the traced outline of a field
const areaF = d => F.region(parsePath(d, 0.05).map(s => s.pts), 3)
const lineF = (d, w, into = null) => F.strokes(parsePath(d, 0.05).map(s => ({ pts: s.pts, closed: s.closed })), w, 3, into)
const outline = T => loopsD(F.trace(T, 0.03))

const half = r => `M${r2(12 - r)} 7.5H${r2(12 + r)}A${r} ${r} 0 0 1 ${r2(12 - r)} 7.5Z`
const SEEDS = [[8, 10], [16, 10], [12, 11.4], [9.6, 13.4], [14.4, 13.4]]
function seed(cx, cy) {
  let ux = 12 - cx, uy = 7.5 - cy
  const l = Math.hypot(ux, uy); ux /= l; uy /= l
  const vx = -uy, vy = ux
  const P = (a, b) => pt(cx + ux * a + vx * b, cy + uy * a + vy * b)
  return `M${P(0.8, 0)}C${P(0.3, 0.55)} ${P(-0.6, 0.48)} ${P(-0.6, 0)}C${P(-0.6, -0.48)} ${P(0.3, -0.55)} ${P(0.8, 0)}Z`
}

export default function render(icon) {
  const n = (icon && icon.name) || 'watermelon'
  return [
    ['path', { d: half(9.75), fill: C.c4, ...INK, class: 'wm-k' }],
    ['path', { d: half(8.25), fill: C.shine, ...INK, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: half(7), fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: 'M6.3 9.1Q6.9 11.6 8.6 13.1', stroke: C.shine, 'stroke-width': 0.5, 'stroke-linecap': 'round', opacity: 0.85, class: 'wm-shine' }],
    ['path', { d: SEEDS.map(([x, y]) => seed(x, y)).join(''), fill: C.ink, class: 'wm-s' }],
  ]
}

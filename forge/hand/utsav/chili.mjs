// utsav chili: a plump red-orange pepper tapering in a curve to a fine tip, a teal stem cap with a wavy rim and a curled stem, a cream highlight line along its side and the gold inner trim.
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

const SPINE = 'M6.5 8.5C6.25 15 12 20 20.75 19.75'
const P = parsePath(SPINE, 0.05)[0].pts
const S = [0]
for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
const LEN = S.at(-1)
const half = s => Math.max(0.3, 2.45 * Math.pow(1 - s / LEN, 0.8))
function at(s) {
  let i = 1
  while (i < P.length - 1 && S[i] < s) i++
  const a = P[i - 1], b = P[i], l = S[i] - S[i - 1] || 1, u = Math.min(1, Math.max(0, (s - S[i - 1]) / l))
  const tx = (b[0] - a[0]) / l, ty = (b[1] - a[1]) / l
  return { x: a[0] + (b[0] - a[0]) * u, y: a[1] + (b[1] - a[1]) * u, nx: -ty, ny: tx }
}
const CALYX = 'M3.75 8.6C3.75 6.4 5 5.4 6.5 5.4C8 5.4 9.25 6.4 9.25 8.6Q8.4 7.8 7.8 9Q7.1 8.1 6.5 9.2Q5.9 8.1 5.2 9Q4.6 7.8 3.75 8.6Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'chili'
  const g = `wg-utsav-${n}-0`
  const T = F.field(1)
  for (let s = 0; s <= LEN + 1e-6; s += 0.08) { const p = at(s); F.strokes([{ pts: [[p.x, p.y]] }], 2 * half(s), 0.6, T) }
  const body = outline(T)
  let hl = ''
  for (let s = LEN * 0.12; s <= LEN * 0.52; s += 0.4) { const p = at(s), h = half(s) * 0.5; hl += (hl ? 'L' : 'M') + pt(p.x - p.nx * h, p.y - p.ny * h) }
  return [
    ['defs', {}, [grad(g, 6, 7, 18, 20, C.c2, C.c3)]],
    ['path', { d: body, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(body, 'wm-shine'),
    ['path', { d: hl, stroke: C.shine, 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-shine' }],
    ...rod('M6.5 5.8Q6.5 3.6 8.75 2.9', C.c4, 0.9, 'wm-a'),
    ['path', { d: CALYX, fill: C.c4, ...INK, class: 'wm-a' }],
  ]
}

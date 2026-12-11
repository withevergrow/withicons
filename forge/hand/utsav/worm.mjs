// utsav worm: a plump marigold earthworm wriggling over a hump, ring segments across its body, a rani-pink saddle band, a tapered tail and a round raised head with an eye and a smile.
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

// centreline from the tail tip (left, low) over a hump and a dip to the raised head (right)
const SPINE = 'M2.5 18.75C5.25 18.75 5.5 10.5 9.25 10.5C12.75 10.5 12.5 18.25 15.75 18.25C18.5 18.25 20 15.75 19.75 11.75'
const P = parsePath(SPINE, 0.05)[0].pts
const S = [0]
for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
const LEN = S.at(-1)
// half width: a fine tail tip swelling to the body, a slightly fuller head
const half = s => { const t = s / LEN; return t < 0.34 ? 0.5 + 1.55 * Math.sin((t / 0.34) * Math.PI / 2) : t > 0.88 ? 2.05 + 0.25 * (t - 0.88) / 0.12 : 2.05 }
function at(s) {
  let i = 1
  while (i < P.length - 1 && S[i] < s) i++
  const a = P[i - 1], b = P[i], l = S[i] - S[i - 1] || 1, u = Math.min(1, Math.max(0, (s - S[i - 1]) / l))
  const tx = (b[0] - a[0]) / l, ty = (b[1] - a[1]) / l
  return { x: a[0] + (b[0] - a[0]) * u, y: a[1] + (b[1] - a[1]) * u, tx, ty, nx: -ty, ny: tx }
}
const pt = (x, y) => num(x) + ' ' + num(y)
// the body: a union of discs swept along the spine (a smooth tapered tube)
function tubeField(s0, s1) {
  const T = F.field(1)
  for (let s = s0; s <= s1 + 1e-6; s += 0.08) { const p = at(s); F.strokes([{ pts: [[p.x, p.y]] }], 2 * half(s), 0.6, T) }
  return T
}

export default function render(icon) {
  const n = (icon && icon.name) || 'worm'
  const g = `wg-utsav-${n}-0`
  const T = tubeField(0, LEN)
  const body = loopsD(F.trace(T, 0.03))
  // the saddle band: the tube cut square between two arc lengths
  const b0 = at(LEN * 0.6), b1 = at(LEN * 0.69), B = Float32Array.from(T)
  for (let j = 0; j < F.N; j++) for (let i = 0; i < F.N; i++) {
    const x = i * F.H, y = j * F.H, k = j * F.N + i
    const d0 = -((x - b0.x) * b0.tx + (y - b0.y) * b0.ty), d1 = (x - b1.x) * b1.tx + (y - b1.y) * b1.ty
    B[k] = Math.max(B[k], d0, d1)
  }
  const band = loopsD(F.trace(B, 0.03))
  // ring segments across the body (not over the band, the tail tip or the head)
  let rings = ''
  for (let s = LEN * 0.24; s < LEN * 0.88; s += 1.5) {
    if (s > LEN * 0.56 && s < LEN * 0.73) continue
    const p = at(s), h = half(s) * 0.62
    rings += 'M' + pt(p.x + p.nx * h, p.y + p.ny * h) + 'L' + pt(p.x - p.nx * h, p.y - p.ny * h)
  }
  const head = at(LEN - 0.9)
  return [
    ['defs', {}, [grad(g, 9, 9, 13, 21)]],
    ['path', { d: body, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(body, 'wm-shine'),
    ['path', { d: rings, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: band, fill: C.c3, ...INK, class: 'wm-k' }],
    ...eye(r2(head.x + 0.55), r2(head.y - 0.35), 0.66),
    ['path', { d: `M${pt(head.x + 1.45, head.y + 0.85)}Q${pt(head.x + 0.85, head.y + 1.55)} ${pt(head.x + 0.05, head.y + 1.25)}`, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-k' }],
  ]
}

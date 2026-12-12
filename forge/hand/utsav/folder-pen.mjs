// utsav folder-pen: a dotted marigold folder with a tab, and a small teal pen with a pink cap and cream nib lying on a clear diagonal at the lower right, set off by a gap cut from the folder.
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

const FOLDER = 'M2 6.5A2 2 0 0 1 4 4.5H8.5Q9.25 4.5 9.75 5.1L10.75 6.4Q11.25 7 12 7H18A2 2 0 0 1 20 9V17A2 2 0 0 1 18 19H4A2 2 0 0 1 2 17Z'
const A = -Math.PI / 4, CX = 17.5, CY = 16.5, W = 1.3
const P = (u, v) => [CX + u * Math.cos(A) - v * Math.sin(A), CY + u * Math.sin(A) + v * Math.cos(A)]
const q = (u, v) => P(u, v).map(num).join(' ')
const quad = (u0, u1) => `M${q(u0, -W)}L${q(u1, -W)}L${q(u1, W)}L${q(u0, W)}Z`
const PEN = `M${q(-5, 0)}L${q(-3, -W)}L${q(3.6, -W)}A${W} ${W} 0 0 1 ${q(3.6, W)}L${q(-3, W)}Z`
const BODY = quad(-3, 2.4)
const CAP = `M${q(2.4, -W)}L${q(3.6, -W)}A${W} ${W} 0 0 1 ${q(3.6, W)}L${q(2.4, W)}Z`
const CONE = `M${q(-5, 0)}L${q(-3, -W)}L${q(-3, W)}Z`
const NIB = `M${q(-5, 0)}L${q(-4.15, -0.55)}L${q(-4.15, 0.55)}Z`

export default function render(icon) {
  const n = (icon && icon.name) || 'folder-pen'
  const g = `wg-utsav-${n}-0`
  const Fo = areaF(FOLDER)
  const cut = areaF(PEN)
  F.offset(cut, -1.45)
  F.subtract(Fo, cut)
  const folder = outline(Fo)
  return [
    ['defs', {}, [grad(g, 9, 4.5, 15, 19)]],
    ['path', { d: folder, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(folder, 'wm-shine', 3),
    ['path', { d: BODY, fill: C.c4, ...INK, class: 'wm-s' }],
    ['path', { d: CAP, fill: C.c3, ...INK, class: 'wm-s' }],
    ['path', { d: CONE, fill: C.shine, ...INK, class: 'wm-s' }],
    ['path', { d: NIB, fill: C.ink, class: 'wm-s' }],
    ['path', { d: `M${q(-1.8, -0.55)}L${q(1.6, -0.55)}`, stroke: C.shine, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}

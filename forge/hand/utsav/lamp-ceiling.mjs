// utsav lamp-ceiling: a gold ceiling plate and cord dropping to a cap that holds a marigold dome shade with dotted trim, a cream bulb under the rim and a fan of short gold light rays below.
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

const SHADE = 'M4.5 15A7.5 6.5 0 0 1 19.5 15Z'
const CAP = 'M10.5 9.25V8.25A.75 .75 0 0 1 11.25 7.5H12.75A.75 .75 0 0 1 13.5 8.25V9.25Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'lamp-ceiling'
  const g = `wg-utsav-${n}-0`
  let rays = ''
  for (const a of [-55, -27, 0, 27, 55]) {
    const t = a * Math.PI / 180, s = Math.sin(t), c = Math.cos(t)
    rays += 'M' + pt(12 + 4.1 * s, 15 + 4.1 * c) + 'L' + pt(12 + 6.3 * s, 15 + 6.3 * c)
  }
  return [
    ['defs', {}, [grad(g, 9, 8.5, 15, 15)]],
    ...rod('M12 3V7.5', C.accent, 0.55, 'wm-k'),
    ['path', { d: 'M9.5 2H14.5A.6 .6 0 0 1 14.5 3.2H9.5A.6 .6 0 0 1 9.5 2Z', fill: C.accent, ...INK, class: 'wm-k' }],
    ['path', { d: discD(12, 15, 2.1), fill: C.shine, ...INK, class: 'wm-a' }],
    ['path', { d: SHADE, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(SHADE, 'wm-shine', 3),
    ['path', { d: CAP, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: rays, stroke: C.ink, 'stroke-width': 2.05, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: rays, stroke: C.edge, 'stroke-width': 0.85, 'stroke-linecap': 'round', class: 'wm-a' }],
  ]
}

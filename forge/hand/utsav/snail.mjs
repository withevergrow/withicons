// utsav snail: a big marigold shell with a pink-and-ink spiral riding on a long cream body that rises at the front into a head with two eye stalks.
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

const FOOT = 'M2 20.25C2 19 3.5 18 6 18H15.5C16.75 18 17 16.75 17 15.25V12.75A2.25 2.25 0 0 1 21.5 12.75V17.25C21.5 19 20.25 20.25 18.25 20.25Z'
const SHELL = 'M4.25 12.5A5.75 5.75 0 1 1 15.75 12.5A5.75 5.75 0 1 1 4.25 12.5Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'snail'
  const g = `wg-utsav-${n}-0`
  // Archimedean spiral from the hub out toward the lower right of the shell
  let sp = ''
  const T = 3.3 * Math.PI, a0 = 0.35, b = (4.1 - a0) / T
  for (let t = 0; t <= T + 1e-6; t += 0.12) {
    const r = a0 + b * t, ang = t + Math.PI * 0.75
    sp += (sp ? 'L' : 'M') + pt(10.25 + r * Math.cos(ang), 12.4 + r * Math.sin(ang))
  }
  return [
    ['defs', {}, [grad(g, 7, 6.75, 13, 18.25)]],
    ['path', { d: 'M18.5 10.75L17.75 6.75M20.25 10.75L21 6.75', stroke: C.ink, 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: FOOT, fill: C.shine, ...INK, class: 'wm-k' }],
    ...trim(FOOT, 'wm-shine'),
    ...eye(17.75, 6.6, 0.85),
    ...eye(21, 6.6, 0.85),
    ['path', { d: 'M19.1 14.6Q19.75 15.2 20.5 14.6', stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: SHELL, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(SHELL, 'wm-shine'),
    ['path', { d: sp, stroke: C.ink, 'stroke-width': 1.35, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }],
    ['path', { d: sp, stroke: C.c3, 'stroke-width': 0.55, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }],
  ]
}

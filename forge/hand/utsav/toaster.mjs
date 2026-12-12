// utsav toaster: a rounded marigold toaster body with dotted trim, two golden toast slices (cream crumb) peeking out of dark slots on top, a teal lever on the right side, a pink dial and two small feet.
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

const BODY = 'M5 10H17A3 3 0 0 1 20 13V17.5A2.5 2.5 0 0 1 17.5 20H4.5A2.5 2.5 0 0 1 2 17.5V13A3 3 0 0 1 5 10Z'
const LEVER = 'M19 12.25H21.5A1 1 0 0 1 21.5 14.25H19Z'
const slice = (x0, x1) => `M${x0} 11.5V6.75C${x0 - 0.75} 6.25 ${x0 - 0.5} 4.25 ${x0 + 1.5} 4.25H${x1 - 1.5}C${x1 + 0.5} 4.25 ${x1 + 0.75} 6.25 ${x1} 6.75V11.5Z`
const S1 = slice(4.75, 9.75), S2 = slice(12.25, 17.25)

export default function render(icon) {
  const n = (icon && icon.name) || 'toaster'
  const g = `wg-utsav-${n}-0`
  const crumb = loopsD([...inset(S1, 0.95), ...inset(S2, 0.95)])
  return [
    ['defs', {}, [grad(g, 9, 10, 13, 20)]],
    ['path', { d: S1 + S2, fill: C.accent, ...INK, class: 'wm-a' }],
    ['path', { d: crumb, fill: C.shine, class: 'wm-a' }],
    ['path', { d: 'M4.5 19.5H6.5V21H4.5ZM15.5 19.5H17.5V21H15.5Z', fill: C.ink, ...INK, class: 'wm-k' }],
    ['path', { d: LEVER, fill: C.c4, ...INK, class: 'wm-k' }],
    ['path', { d: BODY, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(BODY, 'wm-shine', 3),
    ['path', { d: 'M4.25 11.1H10.25M11.75 11.1H17.75', stroke: C.ink, 'stroke-width': 1.1, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: discD(16, 15.75, 1.2), fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: 'M16 15.75L16.6 15.15', stroke: C.shine, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}

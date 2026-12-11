// utsav walkie-talkie: a marigold handset with a tall teal antenna tipped with a pink bead, a gold channel knob, a teal screen, a round cream speaker grille with ink holes and a pink push-to-talk button on the side.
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

const BODY = 'M8.75 7.5H15.25A2.25 2.25 0 0 1 17.5 9.75V19.25A2.25 2.25 0 0 1 15.25 21.5H8.75A2.25 2.25 0 0 1 6.5 19.25V9.75A2.25 2.25 0 0 1 8.75 7.5Z'
const SCREEN = 'M9.25 9.5H14.75A.75 .75 0 0 1 15.5 10.25V12.25A.75 .75 0 0 1 14.75 13H9.25A.75 .75 0 0 1 8.5 12.25V10.25A.75 .75 0 0 1 9.25 9.5Z'
const PTT = 'M5.5 10.25H7V14.25H5.5A.6 .6 0 0 1 4.9 13.65V10.85A.6 .6 0 0 1 5.5 10.25Z'
const KNOB = 'M14.25 5.75H15.75A.4 .4 0 0 1 16.15 6.15V7.5H13.85V6.15A.4 .4 0 0 1 14.25 5.75Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'walkie-talkie'
  const g = `wg-utsav-${n}-0`
  let holes = discD(12, 17.25, 0.42)
  for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; holes += discD(12 + 1.55 * Math.cos(a), 17.25 + 1.55 * Math.sin(a), 0.4) }
  return [
    ['defs', {}, [grad(g, 9, 7.5, 15, 21.5)]],
    ...rod('M9 7.5V3', C.c4, 1.3, 'wm-k'),
    ['path', { d: discD(9, 2.6, 0.95), fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: KNOB, fill: C.accent, ...INK, class: 'wm-k' }],
    ['path', { d: PTT, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: BODY, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(BODY, 'wm-shine'),
    ['path', { d: SCREEN, fill: C.c4, ...INK, class: 'wm-a' }],
    ['path', { d: 'M9.6 11.9V10.85Q9.6 10.5 9.95 10.5H11', stroke: C.shine, 'stroke-width': 0.45, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-shine' }],
    ['path', { d: discD(12, 17.25, 2.85), fill: C.shine, ...INK, class: 'wm-k' }],
    ['path', { d: holes, fill: C.ink, class: 'wm-k' }],
  ]
}

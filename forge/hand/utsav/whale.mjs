// utsav whale: a cartoon whale swimming left, a big rounded marigold body tapering to a raised two-lobed tail fluke, a cream grooved belly, a small eye and a mouth line, and a two-arc teal water spout above its head.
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

// a cartoon whale swimming left: a big rounded head and body tapering to a raised two-lobed tail fluke, a cream
// belly with grooves, a small eye and a smiling mouth line, and a two-arc teal water spout above its head
const BODY = 'M2.5 14C2.5 10.25 5.5 8 9.5 8C13.5 8 15.75 10.25 17 12.75C17.5 11.5 17.6 10.5 17.25 9.25C16.25 8.75 15.6 7.75 15.5 6.5C17 6.4 18.25 7 19 8C19.75 6.9 21 6.4 22.25 6.6C22.1 8 21.25 9 20.1 9.5C20.15 12.25 19.25 14.75 17.75 16.5C15.75 18.75 12.75 19.5 9.5 19.5C5.25 19.5 2.5 17.5 2.5 14Z'
const BELLY = 'M2.95 15.75C4.5 15.4 7.5 16 9.75 16.75C12 17.5 14.5 17.6 16.75 17.1C14.9 18.8 12.4 19.5 9.5 19.5C6.3 19.5 3.9 18.25 2.95 15.75Z'
const SPOUT = 'M7.5 7.25V5M7.5 5C6.9 3.6 5.6 3 4.25 3.4M7.5 5C8.1 3.6 9.4 3 10.75 3.4'

export default function render(icon) {
  const n = (icon && icon.name) || 'whale'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 10, 6.5, 14, 19.5)]],
    ...rod(SPOUT, C.c4, 0.95, 'wm-s'),
    ['path', { d: discD(4, 4.75, 0.55) + discD(11, 4.75, 0.55), fill: C.c4, ...INK, 'stroke-width': 0.4, class: 'wm-s' }],
    ['path', { d: BODY, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(BODY, 'wm-shine'),
    ['path', { d: BELLY, fill: C.shine, ...INK, class: 'wm-k' }],
    ['path', { d: 'M6 17.1L5.6 18.3M8.75 17.6L8.5 19M11.5 18.15L11.4 19.3', stroke: C.ink, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-k' }],
    ...eye(6.25, 12, 0.7),
    ['path', { d: 'M2.75 14.2C4.5 14.75 6.5 14.6 8 13.75', stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M12 13.25C12.75 14.25 13.75 14.5 14.5 14.25', stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-k' }],
  ]
}

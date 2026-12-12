// utsav drill: a cordless pistol-grip drill facing right, a long rounded marigold motor body with vent slots, a slanted grip with a pink trigger, a wide rani-pink battery base, and a pink chuck with a thin gold bit.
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
const rod = (d, col, w, cls = 'wm-k') => [['path', { d, stroke: C.ink, 'stroke-width': r2(w + 2 * U.INK), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }], ['path', { d, stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]]
const P = (d, fill, cls = 'wm-k', w = U.INK) => ['path', { d, fill, ...INK, 'stroke-width': w, class: cls }]
// a polygon from points
const poly = pts => 'M' + pts.map(p => `${num(p[0])} ${num(p[1])}`).join('L') + 'Z'

const BODY = 'M5.25 4.75H14.25A3 3 0 0 1 17.25 7.75V9.25A3 3 0 0 1 14.25 12.25H5.25A2.25 2.25 0 0 1 3 10V7A2.25 2.25 0 0 1 5.25 4.75Z'
const GRIP = 'M5.5 11.5H12L11.25 17.5H6.5Z'
const BATT = 'M5 17.25H12.75A1 1 0 0 1 13.75 18.25V20.5A1 1 0 0 1 12.75 21.5H5A1 1 0 0 1 4 20.5V18.25A1 1 0 0 1 5 17.25Z'
const CHUCK = 'M17 6.5H19.25L20 7.25V9.75L19.25 10.5H17Z'
const TRIG = 'M11.5 12.25H12.9A0.9 0.9 0 0 1 12.9 14.05H11.3Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'drill'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 8, 4.75, 11, 17.5)]],
    ...rod('M20 8.5H22.25', C.accent, 0.75, 'wm-a'),
    P(CHUCK, C.c3, 'wm-a'),
    P(TRIG, C.c3),
    P(GRIP, `url(#${g})`), ...trim(GRIP),
    P(BODY, `url(#${g})`), ...trim(BODY),
    ['path', { d: 'M5.5 7.25V9.75M7.25 7.25V9.75', stroke: C.ink, 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-k' }],
    P(BATT, C.c3),
    ['path', { d: discD(7.25, 19.4, 0.4) + discD(8.85, 19.4, 0.4) + discD(10.45, 19.4, 0.4), fill: C.shine, class: 'wm-shine' }],
  ]
}

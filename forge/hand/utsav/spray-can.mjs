// utsav spray-can: a tall marigold aerosol can with a rounded shoulder and a pink label band, a teal actuator cap with a gold nozzle pointing right, and a fine fan of small coloured mist dots.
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

// an aerosol spray can: a tall marigold can with a rounded shoulder and a pink label band, a teal actuator cap with
// a nozzle pointing right, and a fine mist of small coloured dots fanning out from the nozzle
const CAN = 'M6 11.25C6 9.5 7.4 8.25 9.25 8.25H12.75C14.6 8.25 16 9.5 16 11.25V19.75C16 20.75 15.25 21.5 14.25 21.5H7.75C6.75 21.5 6 20.75 6 19.75Z'
const BAND = 'M6 13.25H16V17.75H6Z'
const CAP = 'M8.5 8.25V5.75A1 1 0 0 1 9.5 4.75H12.5A1 1 0 0 1 13.5 5.75V8.25Z'
const NOZ = 'M13.5 5.4H14.9A0.6 0.6 0 0 1 14.9 6.6H13.5Z'
// mist: small dots in a widening fan (deterministic positions), cycling through the accent roles
const MIST = [[16.6, 6], [17.4, 4.9], [17.5, 7.1], [18.4, 5.9], [18.5, 3.9], [18.6, 8.1], [19.5, 4.9], [19.6, 7], [20.4, 3], [20.5, 6], [20.5, 9], [21.4, 4.1], [21.5, 7.9], [21.6, 5.95]]

export default function render(icon) {
  const n = (icon && icon.name) || 'spray-can'
  const g = `wg-utsav-${n}-0`
  const cols = [C.c3, C.c4, C.accent]
  const mist = cols.map((c, k) => ['path', { d: MIST.filter((_, i) => i % 3 === k).map(([x, y], i) => discD(x, y, 0.42 + 0.08 * ((i + k) % 2))).join(''), fill: c, ...INK, 'stroke-width': 0.3, class: 'wm-s' }])
  return [
    ['defs', {}, [grad(g, 9, 8, 13, 21.5)]],
    ['path', { d: CAN, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(CAN, 'wm-shine'),
    ['path', { d: BAND, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: discD(8, 15.5, 0.4) + discD(11, 15.5, 0.4) + discD(14, 15.5, 0.4), fill: C.shine, class: 'wm-shine' }],
    ['path', { d: 'M7.6 11.25V12M7.6 19V19.75', stroke: C.shine, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: NOZ, fill: C.accent, ...INK, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: CAP, fill: C.c4, ...INK, class: 'wm-k' }],
    ...mist,
  ]
}

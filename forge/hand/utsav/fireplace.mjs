// utsav fireplace: a marigold brick hearth with a wide pink mantel shelf, gold mortar lines across the bricks, a dark plum firebox under a round arch, and a big gold-and-pink flame rising from a cream log.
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

const SURR = 'M3 5.75H21V21.5H3Z'
const BOX = 'M7.25 21.5V13.75A4.75 4.75 0 0 1 16.75 13.75V21.5Z'
const MANTEL = 'M2.25 3.25H21.75A0.75 0.75 0 0 1 22.5 4V5.5A0.75 0.75 0 0 1 21.75 6.25H2.25A0.75 0.75 0 0 1 1.5 5.5V4A0.75 0.75 0 0 1 2.25 3.25Z'
// mortar lines on the brick surround (kept off the firebox arch)
const BRICKS = 'M3.75 9.75H7.25M16.75 9.75H20.25M3.75 13.75H6.75M17.25 13.75H20.25M3.75 17.75H6.75M17.25 17.75H20.25M5.25 6.75V9.25M18.75 6.75V9.25M5 10.25V13.25M19 10.25V13.25M5.25 14.25V17.25M18.75 14.25V17.25M9.5 7V8.75M12 7V8.25M14.5 7V8.75'
const FLAME = 'M12 10C13.4 12.1 15.5 13.6 15.5 16.25C15.5 18.3 13.9 19.75 12 19.75C10.1 19.75 8.5 18.3 8.5 16.25C8.5 14.6 9.5 13.5 10.4 12.6C10.6 13.5 11 14 11.4 14.15C11.3 12.6 11.4 11.2 12 10Z'
const CORE = 'M12 14.75C12.75 15.75 13.5 16.6 13.5 17.6C13.5 18.6 12.8 19.25 12 19.25C11.2 19.25 10.5 18.6 10.5 17.6C10.5 16.6 11.25 15.75 12 14.75Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'fireplace'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 9, 5, 15, 21.5)]],
    P(SURR, `url(#${g})`), ...trim(SURR),
    ['path', { d: BRICKS, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linecap': 'round', class: 'wm-k' }],
    P(BOX, C.ink),
    P(FLAME, C.accent, 'wm-a'),
    ['path', { d: CORE, fill: C.c3, class: 'wm-a' }],
    ...rod('M8.75 19.9H15.25', C.shine, 1.9),
    ['path', { d: discD(8.75, 19.9, 0.45) + discD(15.25, 19.9, 0.45), fill: C.accent, class: 'wm-k' }],
    P(MANTEL, C.c3),
    ['path', { d: discD(6, 4.75, 0.38) + discD(9.33, 4.75, 0.38) + discD(12.67, 4.75, 0.38) + discD(16, 4.75, 0.38) + discD(19.33, 4.75, 0.38), fill: C.shine, class: 'wm-shine' }],
  ]
}

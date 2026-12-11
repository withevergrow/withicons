// utsav playground: a playground slide, a pink ladder with rungs and handrails on the left, a marigold platform on top, and a broad marigold slide sweeping down to the right and flattening out at the ground.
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

// the slide: one broad band from the platform edge curving down to a flat run-out
function slide() {
  const M = F.field(1)
  const pts = []
  for (let i = 0; i <= 30; i++) {
    const t = i / 30
    // cubic from (11.5, 8.75) to (20.75, 19.5), controls (15.75, 8.75) (15.5, 19.5)
    const u = 1 - t
    pts.push([u * u * u * 11.5 + 3 * u * u * t * 15.75 + 3 * u * t * t * 15.5 + t * t * t * 20.75, u * u * u * 8.75 + 3 * u * u * t * 8.75 + 3 * u * t * t * 19.5 + t * t * t * 19.5])
  }
  F.strokes([{ pts }], 3.5, 1, M)
  return loopsD(F.trace(M, 0.03))
}
const SLIDE = slide()
const PLAT = 'M3 6.5H12A1 1 0 0 1 13 7.5V9.5A1 1 0 0 1 12 10.5H3A1 1 0 0 1 2 9.5V7.5A1 1 0 0 1 3 6.5Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'playground'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 8, 5, 16, 21)]],
    // ladder: two rails (running up as handrails) and three rungs
    ...rod('M3.75 3V21.25M8.75 3V21.25M3.75 14H8.75M3.75 18H8.75', C.c3, 1),
    P(SLIDE, `url(#${g})`), ...trim(SLIDE),
    P(PLAT, `url(#${g})`),
    ['path', { d: 'M2 21.75H22', stroke: C.ink, 'stroke-width': 1, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: discD(4.5, 8.5, 0.38) + discD(7.5, 8.5, 0.38) + discD(10.5, 8.5, 0.38), fill: C.shine, class: 'wm-deco' }],
  ]
}

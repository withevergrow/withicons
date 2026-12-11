// utsav wreath: a round ring of peacock-teal leaves (pointed tips all round, a gold vein line inside), clusters of rani-pink berries at the top and sides, and a clear marigold bow with two tails at the bottom.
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

const CX = 12, CY = 11.25
// the leaf ring: two rows of almond leaves, each tilted off the tangent, unioned into one leafy band
function ring() {
  const M = F.field(1)
  const leaf = (a, R, len, wid, tilt) => {
    const ca = Math.cos(a), sa = Math.sin(a), tx = -sa, ty = ca
    const c = Math.cos(tilt), s = Math.sin(tilt), ux = tx * c + ca * s, uy = ty * c + sa * s, vx = -uy, vy = ux
    const cx = CX + ca * R, cy = CY + sa * R, pts = []
    for (let i = 0; i <= 40; i++) {
      const up = i <= 20, t = up ? -1 + i / 10 : 1 - (i - 20) / 10, w = (wid / 2) * Math.pow(1 - t * t, 0.8) * (up ? 1 : -1)
      pts.push([cx + ux * t * len / 2 + vx * w, cy + uy * t * len / 2 + vy * w])
    }
    F.region([pts], 1, M)
  }
  for (let k = 0; k < 11; k++) {
    const a = (k / 11) * Math.PI * 2
    leaf(a, 7.5, 5, 2.8, 0.55)
    leaf(a + Math.PI / 11, 5.3, 4.4, 2.4, -0.55)
  }
  // keep the band solid between the rows, and the middle open
  F.strokes([{ pts: Array.from({ length: 49 }, (_, i) => [CX + 6.35 * Math.cos(i / 48 * Math.PI * 2), CY + 6.35 * Math.sin(i / 48 * Math.PI * 2)]), closed: true }], 3, 1, M)
  return loopsD(F.trace(M, 0.04))
}
const RING = ring()
const berries = (x, y, cls = 'wm-shine') => {
  const d = discD(x - 0.75, y + 0.3, 0.75) + discD(x + 0.75, y + 0.3, 0.75) + discD(x, y - 0.75, 0.75)
  return [P(d, C.c3, cls, 0.45), ['path', { d: discD(x - 0.95, y + 0.1, 0.22) + discD(x + 0.55, y + 0.1, 0.22) + discD(x - 0.2, y - 0.95, 0.22), fill: C.shine, class: cls }]]
}
// the bow: two loops and two tails round a knot
const LOOPS = 'M12 18.25C10.4 16.1 6.25 15.1 6.25 17.75C6.25 20.1 10.25 20 12 18.25C13.75 20 17.75 20.1 17.75 17.75C17.75 15.1 13.6 16.1 12 18.25Z'
const TAILS = 'M11.25 18.5L8.75 22.5L10.35 22L11.25 23L12.25 19ZM12.75 18.5L15.25 22.5L13.65 22L12.75 23L11.75 19Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'wreath'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 9, 16, 15, 22.75)]],
    P(RING, C.c4), ...trim(discD(CX, CY, 7.7) + 'M' + num(CX - 5) + ' ' + num(CY) + 'a5 5 0 1 1 10 0a5 5 0 1 1 -10 0z'),
    ...berries(12, 3.9), ...berries(4.6, 12.25), ...berries(19.4, 12.25),
    P(TAILS, `url(#${g})`, 'wm-a'),
    P(LOOPS, `url(#${g})`, 'wm-a'),
    P(discD(12, 18.3, 1.2), C.c3, 'wm-a'),
  ]
}

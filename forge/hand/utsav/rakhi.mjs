// utsav rakhi: a big round marigold flower centrepiece (scalloped petals, gold inner line, pink ring) with a peacock-teal jewel at its heart, sitting on a rani-pink thread tied into a wide loop with three beads strung along the bottom.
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

const CX = 12, CY = 9.75
// the flower: a disc with ten round scallops
function flower(R, k, r) {
  const M = F.field(1)
  F.region([parsePath(discD(CX, CY, R - r * 0.6), 0.1)[0].pts], 1, M)
  const pts = []
  for (let i = 0; i < k; i++) { const a = (i / k) * Math.PI * 2 - Math.PI / 2; pts.push({ pts: [[CX + Math.cos(a) * (R - r), CY + Math.sin(a) * (R - r)]] }) }
  F.strokes(pts, 2 * r, 1, M)
  return loopsD(F.trace(M, 0.03))
}
const FLOWER = flower(6.5, 10, 1.7)
const THREAD = 'M12 7A9.25 7.25 0 1 0 12 21.5A9.25 7.25 0 1 0 12 7Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'rakhi'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 9, 5.25, 15, 18.75)]],
    ...rod(THREAD, C.c3, 0.9),
    P(discD(6.15, 19.85, 1.1) + discD(17.85, 19.85, 1.1), C.accent),
    P(discD(12, 21.45, 1.25), C.c4),
    ['path', { d: discD(5.8, 19.5, 0.3) + discD(17.5, 19.5, 0.3) + discD(11.6, 21.05, 0.32), fill: C.shine, class: 'wm-k' }],
    P(FLOWER, `url(#${g})`), ...trim(FLOWER),
    P(discD(CX, CY, 3.1), C.c3),
    P(discD(CX, CY, 1.75), C.c4, 'wm-s'),
    ['path', { d: discD(11.45, 11.4, 0.45), fill: C.shine, class: 'wm-s' }],
    ['path', { d: [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * Math.PI * 2 + Math.PI / 8; return discD(CX + Math.cos(a) * 2.45, CY + Math.sin(a) * 2.45, 0.24) }).join(''), fill: C.shine, class: 'wm-shine' }],
  ]
}
